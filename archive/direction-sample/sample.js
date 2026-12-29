document.documentElement.classList.add('js');
const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
let motion = sessionStorage.getItem('khojj-sample-motion') || (reducedQuery.matches ? 'reduced' : 'full');
const pointerQuery = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 551px)');
const field = document.querySelector('.search-field');
const world = document.querySelector('.search-world');
const mapButton = document.getElementById('map-mode');
const mapPreview = document.getElementById('map-preview');
const defaultPreview = mapPreview?.textContent;
const motionButtons = [...document.querySelectorAll('.motion-toggle')];
const journey = document.querySelector('.eye-journey');
const stage = document.querySelector('.eye-stage');
let lastPointer = null;

function applyMotion() {
  document.body.dataset.motion = motion;
  motionButtons.forEach(button => button.textContent = motion === 'full' ? 'Reduce motion' : 'Enable motion');
  if (field) {
    const search = pointerQuery.matches && motion === 'full';
    field.dataset.searching = String(search);
    field.dataset.pointer = 'false';
    document.querySelector('.mouse-instruction').hidden = !search;
    document.querySelector('.touch-instruction').style.display = search ? 'none' : 'block';
    if (mapButton) mapButton.textContent = field.dataset.view === 'index' ? 'Return to map ↗' : 'Show index ≡';
  }
  renderScroll();
}
motionButtons.forEach(button => button.addEventListener('click', () => {
  motion = motion === 'full' ? 'reduced' : 'full';
  sessionStorage.setItem('khojj-sample-motion', motion);
  applyMotion();
}));
pointerQuery.addEventListener('change', applyMotion);
reducedQuery.addEventListener('change', () => {
  if (!sessionStorage.getItem('khojj-sample-motion')) { motion = reducedQuery.matches ? 'reduced' : 'full'; applyMotion(); }
});

function paintPointer(x, y) {
  if (!field) return;
  const bounds = field.getBoundingClientRect();
  if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) {
    field.dataset.pointer = 'false';
    return;
  }
  field.style.setProperty('--look-x', `${x - bounds.left}px`);
  field.style.setProperty('--look-y', `${y - bounds.top}px`);
  field.dataset.pointer = 'true';
}
field?.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !pointerQuery.matches || motion !== 'full') return;
  lastPointer = {x:event.clientX,y:event.clientY};
  field.dataset.input = 'pointer';
  paintPointer(lastPointer.x,lastPointer.y);
});
field?.addEventListener('pointerleave', () => {
  lastPointer = null;
  field.dataset.pointer = 'false';
  if (mapPreview) mapPreview.textContent = defaultPreview;
});
window.addEventListener('keydown', event => {
  if (!field || !['Tab','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End','Enter',' '].includes(event.key)) return;
  field.dataset.input = 'keyboard';
  field.dataset.pointer = 'false';
  lastPointer = null;
});
window.addEventListener('blur', () => { if(field)field.dataset.pointer='false';lastPointer=null; });
mapButton?.addEventListener('click', () => {
  const index = field.dataset.view !== 'index';
  field.dataset.view = index ? 'index' : 'search';
  mapButton.setAttribute('aria-pressed', String(index));
  mapButton.textContent = index ? 'Return to map ↗' : 'Show index ≡';
});
document.querySelectorAll('.map-node').forEach(node => {
  const show = () => { mapPreview.textContent = node.dataset.description; };
  const hide = () => { mapPreview.textContent = defaultPreview; };
  node.addEventListener('pointerenter', show);
  node.addEventListener('pointerleave', hide);
  node.addEventListener('focus', show);
  node.addEventListener('blur', hide);
});

let frame = 0;
function renderScroll() {
  frame = 0;
  if (journey && stage && motion === 'full') {
    const bounds = journey.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -bounds.top / Math.max(1,bounds.height-innerHeight)));
    const open = Math.max(0,Math.min(1,(p-.1)/.75));
    const smooth = open * open * (3 - 2 * open);
    stage.style.setProperty('--eye-zoom', String(1+Math.pow(smooth,1.5)*17));
    stage.style.setProperty('--eye-opacity', String(Math.max(0,1-open*1.6)));
    stage.style.setProperty('--iris-x', `${smooth*88}%`);
    stage.style.setProperty('--iris-y', `${Math.pow(smooth,1.5)*85}%`);
  }
  if (lastPointer && field) paintPointer(lastPointer.x,lastPointer.y);
}
function schedule() { if(!frame)frame=requestAnimationFrame(renderScroll); }
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in');observer.unobserve(entry.target); }
  });
},{threshold:.1});
document.querySelectorAll('.reveal').forEach(element => {
  if (element.getBoundingClientRect().top > innerHeight) element.dataset.ready = 'true';
  observer.observe(element);
});

const perspectives = [...document.querySelectorAll('[data-perspective][role="tab"]')];
function choosePerspective(tab, focus = false) {
  const key = tab.dataset.perspective;
  perspectives.forEach(button => {
    const selected = button === tab;
    button.setAttribute('aria-selected',String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
  });
  const image = document.getElementById('perspective-image');
  image.dataset.perspective = key;
  image.setAttribute('aria-label',`Reserved space for a photograph of ${key === 'people' ? 'the people' : `the ${key}`}`);
  document.getElementById('perspective-label').textContent = `${String(perspectives.indexOf(tab)+1).padStart(2,'0')} / THE ${key.toUpperCase()}`;
  if(focus) tab.focus();
}
perspectives.forEach((tab,index) => {
  tab.addEventListener('click',() => choosePerspective(tab));
  tab.addEventListener('keydown',event => {
    let next=index;
    if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%perspectives.length;
    else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index-1+perspectives.length)%perspectives.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=perspectives.length-1;
    else return;
    event.preventDefault();choosePerspective(perspectives[next],true);
  });
});
const brief = document.querySelector('.brief');
if (brief) {
  brief.hidden = location.hash !== '#start-a-conversation';
  document.querySelector('a[href="#start-a-conversation"]').addEventListener('click', () => { brief.hidden = false; });
  window.addEventListener('hashchange', () => { if(location.hash==='#start-a-conversation')brief.hidden=false; });
}
applyMotion();

// Use the same deliberate offset for hash links and direct review links.
function goToSection(hash, smooth = true) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  window.scrollTo({top:target.getBoundingClientRect().top + window.scrollY - 95, behavior:smooth && motion === 'full' ? 'smooth' : 'instant'});
}
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const hash = link.getAttribute('href');
  if (!document.getElementById(hash.slice(1))) return;
  event.preventDefault();
  history.replaceState(null,'',hash);
  goToSection(hash);
}));
if (location.hash) document.fonts.ready.then(() => requestAnimationFrame(() => goToSection(location.hash, false)));
