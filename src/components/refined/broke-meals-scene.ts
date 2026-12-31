import * as T from "three";

type Person = { name: string; handle: string; role: string };
export type RoomScene = { sit: (seat: number | null, instant?: boolean) => void; motion: (enabled: boolean) => void; dispose: () => void };

// A lightweight, procedural room study based on the supplied Broke Meals footage.
// All geometry and textures are local. No avatars, tracking, audio, or remote models.
export function createBrokeMealsScene(host: HTMLElement, people: Person[], pick: (seat: number) => void, ready: () => void, failed: () => void): RoomScene {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(54, 1, .08, 90);
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const geometries = new Set<T.BufferGeometry>();
  const materials = new Set<T.Material>();
  const textures = new Set<T.Texture>();
  const materialCache = new Map<string, T.MeshStandardMaterial>();
  const register = <G extends T.BufferGeometry>(g: G) => { geometries.add(g); return g; };
  const unit = register(new T.BoxGeometry(1, 1, 1));
  const material = (color: string, metalness = 0, roughness = .88) => {
    const key = `${color}/${metalness}/${roughness}`;
    let m = materialCache.get(key);
    if (!m) { m = new T.MeshStandardMaterial({ color, roughness, metalness }); materialCache.set(key, m); materials.add(m); }
    return m;
  };
  const mesh = (geometry: T.BufferGeometry, mat: T.Material, position: number[], parent: T.Object3D = scene) => {
    const object = new T.Mesh(geometry, mat);
    object.position.set(position[0], position[1], position[2]); object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
  };
  const box = (size: number[], position: number[], color: string | T.Material, parent: T.Object3D = scene) => {
    const object = mesh(unit, typeof color === "string" ? material(color) : color, position, parent); object.scale.set(size[0], size[1], size[2]); return object;
  };
  const cylinder = (top: number, bottom: number, height: number, position: number[], color: string | T.Material, parent: T.Object3D = scene, segments = 16) => mesh(register(new T.CylinderGeometry(top, bottom, height, segments)), typeof color === "string" ? material(color) : color, position, parent);
  const beam = (a: number[], b: number[], thickness: number, color: string) => {
    const av = new T.Vector3(a[0],a[1],a[2]), bv = new T.Vector3(b[0],b[1],b[2]), direction = bv.clone().sub(av);
    const object = box([thickness, direction.length(), thickness], av.add(bv).multiplyScalar(.5).toArray(), color);
    object.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), direction.normalize()); return object;
  };
  let seed = 23;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const canvasTexture = (draw: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => void, width = 512, height = 512) => {
    const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas unavailable");
    draw(context, canvas); const texture = new T.CanvasTexture(canvas); texture.colorSpace = T.SRGBColorSpace; textures.add(texture); return texture;
  };
  const wood = canvasTexture((ctx, c) => {
    ctx.fillStyle = "#65402a"; ctx.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 650; i++) { const x = random() * c.width; ctx.strokeStyle = `rgba(${random() > .5 ? "210,155,86" : "29,15,8"},${.05 + random() * .16})`; ctx.lineWidth = random() * 2.2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + random() * 20, 170, x - random() * 20, 340, x + random() * 10, c.height); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#20130b77"; ctx.fillRect(i * 128, 0, 2, c.height); }
  });
  wood.wrapS = wood.wrapT = T.RepeatWrapping;
  const timber = new T.MeshStandardMaterial({ map: wood, color: "#c29b69", roughness: .72 }); materials.add(timber);

  const sky = canvasTexture((ctx, c) => { const g = ctx.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, "#081328"); g.addColorStop(.5, "#244a78"); g.addColorStop(.8, "#45566f"); g.addColorStop(1, "#192118"); ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height); });
  const skyMat = new T.MeshBasicMaterial({ map: sky, side: T.BackSide }); materials.add(skyMat);
  mesh(register(new T.SphereGeometry(55, 24, 16)), skyMat, [0, 0, 0]).castShadow = false;
  scene.fog = new T.FogExp2("#1d2731", .017);
  scene.add(new T.HemisphereLight("#a3bfdc", "#6e3615", 1.35));
  const moon = new T.DirectionalLight("#9fb8dd", 1.8); moon.position.set(-4, 8, -6); moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024); moon.shadow.camera.left = -9; moon.shadow.camera.right = 9; moon.shadow.camera.top = 9; moon.shadow.camera.bottom = -9; moon.shadow.normalBias = .04; scene.add(moon);
  const warmth = new T.PointLight("#ffba65", 26, 14, 2); warmth.position.set(0, 3.3, 0); scene.add(warmth);

  // Terrace floor, exposed timber roof and open balcony.
  box([10, .18, 13], [0, -.1, 0], "#72503b");
  for (let x = -4.5; x <= 4.5; x += 1.5) for (let z = -6; z <= 6; z += 1.5) box([1.48, .018, 1.48], [x, .005, z], ((x + z) % 3 === 0 ? "#80583e" : "#76513c"));
  for (const x of [-4.6, 4.6]) for (const z of [-5.8, 0, 5.8]) box([.15, 3.7, .15], [x, 1.85, z], "#4d3322");
  for (const x of [-4.6, 4.6]) { box([.16, .19, 12], [x, 3.6, 0], "#63472c"); box([.12, .14, 12], [x, 1.1, 0], "#715039"); }
  box([.18, .2, 12], [0, 4.75, 0], "#60412b");
  for (let z = -5.8; z <= 5.8; z += .95) { beam([-4.7, 3.65, z], [0, 4.8, z], .12, "#815f3a"); beam([0, 4.8, z], [4.7, 3.65, z], .12, "#815f3a"); }
  for (let x = -4.4; x <= 4.4; x += .43) { const y = 4.75 - Math.abs(x) * .245; box([.28, .055, 12], [x, y, 0], "#957446"); }
  for (let z = -5; z <= 5; z += 1.2) box([.07, 1.08, .07], [-4.6, .55, z], "#6f5539");

  // Perforated terracotta blocks along the wall, like the supper set.
  const brickMat = material("#a16342");
  const brickParts: { size: number[]; pos: number[] }[] = [];
  for (let y = .35; y < 3.55; y += .48) for (let z = -5.5; z < 5.7; z += .6) {
    brickParts.push({size:[.14,.065,.58],pos:[4.68,y,z]},{size:[.14,.065,.58],pos:[4.68,y+.4,z]},{size:[.14,.4,.065],pos:[4.68,y+.2,z-.255]},{size:[.14,.4,.065],pos:[4.68,y+.2,z+.255]});
  }
  const bricks = new T.InstancedMesh(unit, brickMat, brickParts.length); const dummy = new T.Object3D();
  brickParts.forEach((part,i)=>{dummy.position.set(...part.pos as [number,number,number]);dummy.scale.set(...part.size as [number,number,number]);dummy.updateMatrix();bricks.setMatrixAt(i,dummy.matrix);}); bricks.receiveShadow = true; scene.add(bricks);
  // Two rolled bamboo blinds behind the table.
  for (const center of [-2.25, 1.15]) {
    const slats = new T.InstancedMesh(unit, material("#a58c59"), 66);
    for (let i=0;i<66;i++) { dummy.position.set(center, .55+i*.044, -5.76);dummy.scale.set(3.18,.026,.035);dummy.rotation.set(0,0,0);dummy.updateMatrix();slats.setMatrixAt(i,dummy.matrix); }
    scene.add(slats);
    for (let x=center-1.4;x<center+1.5;x+=.55) box([.012,2.95,.012],[x,2.0,-5.72],"#d8c593");
    cylinder(.055,.055,3.22,[center,3.52,-5.76],"#6a5132").rotation.z = Math.PI/2;
  }

  // Long plank table and the bench on its open side.
  box([1.95,.13,6.8],[0,.9,0],timber);
  for (const x of [-.74,.74]) for (const z of [-2.65,2.65]) box([.16,.86,.16],[x,.43,z],"#40291c");
  for (const z of [-2.65,2.65]) box([1.62,.13,.16],[0,.28,z],"#513521");
  box([.62,.1,6.65],[-1.68,.47,0],timber); box([.09,.33,6.65],[-1.98,.98,0],"#69472e");
  for (const z of [-2.6,0,2.6]) { box([.1,.48,.1],[-1.85,.24,z],"#4e3421"); box([.1,1.1,.1],[-1.98,.55,z],"#4e3421"); }
  const seatPositions = [[-1.7,1.5,-2.15],[-1.7,1.5,0],[-1.7,1.5,2.15],[1.7,1.5,-1.5],[1.7,1.5,1.5],[0,1.5,4.05]];
  const clickable: T.Object3D[] = [];
  const chairs = [[1.65,-1.5],[1.65,1.5],[0,4.02]];
  for (const [i,[x,z]] of chairs.entries()) {
    const chair = new T.Group(); chair.position.set(x,0,z); if (i<2) chair.rotation.y=-Math.PI/2; else chair.rotation.y=Math.PI;
    box([.67,.1,.64],[0,.48,0],"#967b4b",chair);
    for (const a of [-.27,.27]) for (const b of [-.25,.25]) box([.045,.48,.045],[a,.24,b],"#5b4029",chair);
    for (const a of [-.3,.3]) box([.05,.65,.05],[a,.85,-.28],"#8e7044",chair);
    box([.65,.055,.055],[0,1.18,-.28],"#a48b59",chair);
    for (let a=-.25;a<.28;a+=.065) box([.018,.57,.022],[a,.87,-.28],"#b49a63",chair);
    for (let b=.62;b<1.15;b+=.065) box([.58,.013,.022],[0,b,-.27],"#b49a63",chair);
    chair.userData.seat=i<2?i+3:5; chair.children.forEach(child=>child.userData.seat=chair.userData.seat); clickable.push(...chair.children); scene.add(chair);
  }

  // Brass table lamps and place settings.
  const brass = material("#a98642",.62,.32);
  const glow = new T.MeshStandardMaterial({color:"#ffedbd",emissive:"#ffc567",emissiveIntensity:2.0,roughness:.8}); materials.add(glow);
  for (const z of [-2.2,0,2.2]) {
    cylinder(.15,.18,.055,[0,1.0,z],brass); cylinder(.027,.027,.4,[0,1.22,z],brass); cylinder(.19,.19,.17,[0,1.48,z],glow);
    const lamp = new T.PointLight("#ffc269",5,3.5,2); lamp.position.set(0,1.52,z); scene.add(lamp);
  }
  const bowlGeometry = register(new T.LatheGeometry([new T.Vector2(.08,0),new T.Vector2(.15,.018),new T.Vector2(.22,.095),new T.Vector2(.225,.12)],24));
  const glassMat = new T.MeshPhysicalMaterial({color:"#e7e3d2",roughness:.08,metalness:.05,transparent:true,opacity:.28,side:T.DoubleSide}); materials.add(glassMat);
  const cardGeometry = register(new T.PlaneGeometry(.4,.56));
  people.forEach((person,i)=>{
    const side=i<3?-1:1, z=i<3?-2.15+i*2.15:-1.5+(i-3)*3;
    box([.62,.015,.8],[side*.61,.98,z],"#262321");
    mesh(bowlGeometry,brass,[side*.62,1.0,z-.08]);
    cylinder(.075,.07,.29,[side*.28,1.13,z-.31],glassMat,scene,20);
    box([.018,.014,.36],[side*.93,1.0,z],brass);
    const cardTexture=canvasTexture((ctx,c)=>{ctx.fillStyle="#e4d5ac";ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#181711";ctx.fillRect(23,23,c.width-46,c.height-46);ctx.strokeStyle="#e4d5ac";ctx.lineWidth=2;ctx.strokeRect(38,38,c.width-76,c.height-76);ctx.fillStyle="#e4d5ac";ctx.textAlign="center";ctx.font="bold 76px sans-serif";ctx.fillText(person.name.split(" ").map(n=>n[0]).slice(0,2).join(""),c.width/2,215);ctx.font="18px monospace";ctx.fillText(person.name.toUpperCase(),c.width/2,300);ctx.font="16px monospace";ctx.fillText("AWARA / COME AS YOU ARE",c.width/2,390);});
    const cardMat = new T.MeshStandardMaterial({map:cardTexture,roughness:1,side:T.DoubleSide});materials.add(cardMat);
    const card=mesh(cardGeometry,cardMat,[side*.61,1.012,z+.21]);card.rotation.x=-Math.PI/2;card.rotation.z=side===1?Math.PI/2:-Math.PI/2;card.userData.seat=i;clickable.push(card);
  });

  // Hand-painted paper lanterns, wires and warm light.
  const lanternTexture=canvasTexture((ctx,c)=>{ctx.fillStyle="#e9dfbb";ctx.fillRect(0,0,c.width,c.height);ctx.globalAlpha=.6;for(let i=0;i<12;i++){ctx.strokeStyle=i%3===0?"#b23923":i%3===1?"#263026":"#766944";ctx.lineWidth=9+random()*23;ctx.beginPath();ctx.moveTo(random()*c.width,80+random()*350);ctx.bezierCurveTo(random()*c.width,random()*c.height,random()*c.width,random()*c.height,random()*c.width,random()*c.height);ctx.stroke();}ctx.globalAlpha=1;});
  const lanternMat=new T.MeshStandardMaterial({map:lanternTexture,color:"#fff6d5",emissive:"#ffd292",emissiveMap:lanternTexture,emissiveIntensity:1.15,roughness:1});materials.add(lanternMat);
  const sphere=register(new T.SphereGeometry(.37,24,16));
  const lanterns=[[-2.5,3.0,-2.7],[1.8,3.32,-2.3],[-1.0,3.15,.3],[2.6,3.25,2.6],[-2.6,3.1,3.8]];
  lanterns.forEach(([x,y,z])=>{
    const lamp=mesh(sphere,lanternMat,[x,y,z]);lamp.scale.y=1.08;
    beam([x,y+.38,z],[x,4.65-Math.abs(x)*.245,z],.009,"#181912");
    for(let i=-5;i<=5;i++){const yy=i*.062,r=Math.sqrt(.37*.37-yy*yy);const ring=mesh(register(new T.TorusGeometry(r,.004,4,40)),material("#866d44"),[x,y+yy,z]);ring.rotation.x=Math.PI/2;}
  });
  const cordPoints=[new T.Vector3(-4.6,3.65,2),new T.Vector3(0,3.45,1),new T.Vector3(4.6,3.65,2)];
  const cord=register(new T.TubeGeometry(new T.QuadraticBezierCurve3(...cordPoints as [T.Vector3,T.Vector3,T.Vector3]),32,.009,4,false));mesh(cord,material("#151812"),[0,0,0]);

  // The bookshelf, records, little fan and painted barrel from the reference.
  const shelfX=1.05,shelfZ=-5.32;
  for(const x of [-.05,2.15]) for(const z of [-5.62,-5.02]) box([.055,2.4,.055],[x,1.2,z],"#3c453b");
  for(const y of [.3,1.05,1.8]) box([2.3,.065,.68],[shelfX,y,shelfZ],"#755632");
  for(let i=0;i<12;i++){const h=.35+random()*.25;box([.09+random()*.04,h,.35],[.1+i*.16,1.82+h/2,shelfZ], ["#bf9a4c","#e2d3ad","#8a3325","#3f4439"][i%4]);}
  box([.85,.11,.5],[1.0,1.14,-5.2],"#ae8b48");box([.85,.55,.045],[1.0,1.45,-5.44],"#b49b61").rotation.x=-.15;
  cylinder(.23,.23,.014,[1.0,1.21,-5.2],"#151714",scene,28);
  const fan=new T.Group();fan.position.set(.18,2.12,-5.3);cylinder(.14,.2,.055,[0,0,0],"#c5c4ae",fan);box([.06,.3,.065],[0,.16,0],"#c5c4ae",fan);cylinder(.09,.09,.15,[0,.45,0],"#a9a994",fan).rotation.x=Math.PI/2;
  for(let i=0;i<3;i++){const blade=new T.Shape();blade.moveTo(0,0);blade.bezierCurveTo(.04,.24,.23,.38,.29,.25);blade.bezierCurveTo(.31,.1,.12,.01,0,0);const b=mesh(register(new T.ShapeGeometry(blade)),material("#d9d7bb"),[0,.45,.09],fan);b.rotation.z=i*Math.PI*2/3;}
  scene.add(fan);
  cylinder(.39,.42,.98,[3.7,.49,-4.5],"#194e44",scene,24);
  for(const y of [.1,.32,.69,.92]){const band=mesh(register(new T.TorusGeometry(.405,.019,4,28)),material("#171e18"),[3.7,y,-4.5]);band.rotation.x=Math.PI/2;}

  // Leaf silhouettes beyond the open railing, against the blue-hour sky.
  const leafShape=new T.Shape();leafShape.moveTo(0,0);leafShape.quadraticCurveTo(.3,.8,.02,1.55);leafShape.quadraticCurveTo(-.19,.7,0,0);
  const leafGeo=register(new T.ShapeGeometry(leafShape));const leafMat=new T.MeshStandardMaterial({color:"#122b20",side:T.DoubleSide,roughness:1});materials.add(leafMat);
  for(let i=0;i<10;i++){const x=-6-random()*7,z=-8+random()*17,h=2+random()*3;const trunk=cylinder(.07,.15,h,[x,h/2-1,z],"#363c27",scene,7);trunk.rotation.z=.1;for(let j=0;j<9;j++){const leaf=mesh(leafGeo,leafMat,[x,h-1,z]);leaf.rotation.set(.5+random()*.8,j*Math.PI*2/9,1.0+random()*.8);leaf.scale.setScalar(1.2+random()*.6);}}

  const overview=new T.Vector3(3.9,2.65,5.65), overviewLook=new T.Vector3(-.35,1.5,-.8);
  camera.position.copy(overview);const look=overviewLook.clone(), startPosition=overview.clone(), startLook=look.clone(), targetPosition=overview.clone(), targetLook=look.clone();
  let motion=true, disposed=false, frame=0, start=0, transitioning=false, inView=true;
  const pointerOffset=new T.Vector2();
  const render=(now=performance.now())=>{
    frame=0;if(disposed)return;
    if(transitioning){const t=motion?Math.min(1,(now-start)/1300):1;const ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;camera.position.lerpVectors(startPosition,targetPosition,ease);look.lerpVectors(startLook,targetLook,ease);transitioning=t<1;}
    camera.lookAt(look.x+(motion?pointerOffset.x:0),look.y+(motion?pointerOffset.y:0),look.z);renderer.render(scene,camera);
    if(transitioning&&inView&&document.visibilityState==="visible")frame=requestAnimationFrame(render);
  };
  const request=()=>{if(!frame&&!disposed&&inView&&document.visibilityState==="visible")frame=requestAnimationFrame(render);};
  const sit=(seat:number|null,instant=false)=>{startPosition.copy(camera.position);startLook.copy(look);if(seat===null){targetPosition.copy(overview);targetLook.copy(overviewLook);}else{const pos=seatPositions[seat]??seatPositions[5];targetPosition.set(...pos as [number,number,number]);targetLook.set(0,1.18,seat===5?-1.3:pos[2]*.38);}pointerOffset.set(0,0);start=performance.now();transitioning=true;if(instant||!motion){camera.position.copy(targetPosition);look.copy(targetLook);transitioning=false;}request();};
  const resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(!width||!height)return;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);request();});resize.observe(host);
  const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)request();else{cancelAnimationFrame(frame);frame=0;}},{threshold:.01});observer.observe(host);
  const visibility=()=>{if(document.visibilityState==="visible")request();else{cancelAnimationFrame(frame);frame=0;}};document.addEventListener("visibilitychange",visibility);
  const raycaster=new T.Raycaster(), pointer=new T.Vector2();
  const hits=(event:PointerEvent)=>{const r=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(clickable,false);};
  const move=(event:PointerEvent)=>{if(event.pointerType==="mouse"){const r=renderer.domElement.getBoundingClientRect();pointerOffset.set(((event.clientX-r.left)/r.width-.5)*.18,((event.clientY-r.top)/r.height-.5)*-.12);renderer.domElement.style.cursor=hits(event).length?"pointer":"default";request();}};
  const click=(event:PointerEvent)=>{const hit=hits(event)[0];if(hit)pick(hit.object.userData.seat as number);};
  const lost=(event:Event)=>{event.preventDefault();failed();};
  renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",click);renderer.domElement.addEventListener("webglcontextlost",lost);
  render();ready();
  return {sit,motion:(enabled)=>{motion=enabled;if(!motion&&transitioning)sit(null,true);request();},dispose:()=>{disposed=true;cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();document.removeEventListener("visibilitychange",visibility);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",click);renderer.domElement.removeEventListener("webglcontextlost",lost);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}};
}
