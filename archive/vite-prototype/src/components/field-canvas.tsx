import { useEffect, useRef } from "react";
import { field } from "@/lib/field";

const vertexShader = `varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position,1.0);}`;
const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform vec2 uSize;
uniform vec2 uMouse;
uniform float uTime;
uniform float uPalette;
uniform float uReveal;
uniform float uVelocity;
uniform vec3 uTrail[8];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5;float v=0.;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(7.3,3.9);a*=.5;}return v;}
void main(){
  vec2 aspect=vec2(uSize.x/uSize.y,1.);
  vec2 p=(vUv-.5)*aspect;
  vec2 m=(uMouse-.5)*aspect;
  float lens=exp(-dot(p-m,p-m)*14.);
  float trace=0.;
  for(int i=0;i<8;i++){vec2 t=(uTrail[i].xy-.5)*aspect;trace+=exp(-dot(p-t,p-t)*38.)*uTrail[i].z;}
  vec2 q=p+normalize(p-m+vec2(.001))*lens*(.045+uVelocity*.025);
  float n=fbm(q*2.7+vec2(uTime*.018,-uTime*.012));
  float radius=length(q*vec2(.8,1.12));
  float waves=sin((radius+n*.34)*95.-uTime*.17);
  float lines=smoothstep(.94,.998,waves);
  float body=1.-smoothstep(.27,.66,radius+n*.13);
  float edge=smoothstep(.05,.3,radius);
  float grain=hash(gl_FragCoord.xy+mod(uTime,1.))*.035;
  float contour=lines*body*edge;
  float ink=contour*(.1+lens*.45+trace*.11)+grain;
  vec3 darkColor=mix(vec3(.49,.51,.44),vec3(.87,.36,.19),clamp(lens*.5+trace*.12,0.,.8));
  vec3 paperColor=mix(vec3(.17,.2,.15),vec3(.61,.22,.11),lens*.6);
  gl_FragColor=vec4(mix(darkColor,paperColor,uPalette),ink*uReveal);
}`;

export default function FieldCanvas() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    import("three")
      .then((THREE) => {
        if (cancelled || !host.current) return;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
          });
        } catch {
          return;
        }
        const scene = new THREE.Scene();
        const camera = new THREE.Camera();
        const geometry = new THREE.PlaneGeometry(2, 2);
        const uniforms = {
          uSize: { value: new THREE.Vector2(innerWidth, innerHeight) },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uTime: { value: 0 },
          uPalette: { value: field.palette },
          uReveal: { value: field.reveal },
          uVelocity: { value: 0 },
          uTrail: {
            value: Array.from(
              { length: 8 },
              () => new THREE.Vector3(0.5, 0.5, 0),
            ),
          },
        };
        const material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms,
          transparent: true,
          depthTest: false,
          depthWrite: false,
        });
        scene.add(new THREE.Mesh(geometry, material));
        host.current.appendChild(renderer.domElement);
        renderer.setPixelRatio(
          Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.5),
        );
        const resize = () => {
          renderer.setSize(innerWidth, innerHeight);
          uniforms.uSize.value.set(innerWidth, innerHeight);
        };
        resize();
        window.addEventListener("resize", resize);
        const target = new THREE.Vector2();
        let raf = 0,
          last = 0;
        const start = performance.now();
        const render = (time: number) => {
          raf = requestAnimationFrame(render);
          if (
            document.hidden ||
            time - last < 32 ||
            (field.reveal === 0 && uniforms.uReveal.value < 0.001)
          )
            return;
          last = time;
          uniforms.uTime.value = (time - start) / 1000;
          uniforms.uMouse.value.lerp(target.set(field.x, 1 - field.y), 0.08);
          uniforms.uPalette.value +=
            (field.palette - uniforms.uPalette.value) * 0.06;
          uniforms.uReveal.value +=
            (field.reveal - uniforms.uReveal.value) * 0.045;
          uniforms.uVelocity.value +=
            (Math.min(field.velocity, 2) - uniforms.uVelocity.value) * 0.07;
          uniforms.uTrail.value.forEach((point, i) => {
            const t = field.trail[i];
            point.set(t.x, 1 - t.y, t.age);
          });
          renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(render);
        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", resize);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
        if (cancelled) cleanup();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return <div ref={host} className="field-canvas" aria-hidden="true" />;
}
