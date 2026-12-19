const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const menu = $('#menu'), nav = $('#nav');
const language = $('.language');
const versions = $$('.languages a');
const toggle = $('.explore-toggle'), dropdown = $('#explore-links');
function expand(open) {
  toggle.setAttribute('aria-expanded', String(open));
  dropdown.hidden = !open;
}
function setMenu(open) {
  if (!open) expand(false);
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? menu.dataset.close : menu.dataset.open);
  menu.querySelector('path').setAttribute('d',open ? 'M4 4l16 16M4 20 20 4' : 'M2 5h20M2 12h20M2 19h20');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
toggle.onclick = () => expand(dropdown.hidden);
toggle.onkeydown = e => {
  if (e.key !== 'ArrowDown') return;
  e.preventDefault();
  expand(true);
  dropdown.querySelector('a').focus();
};
dropdown.onkeydown = e => {
  if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  const items = Array.from(dropdown.children);
  items[(items.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
};
function dismiss(e) {
  if (!language.contains(e.target)) language.open = false;
  if (!$('.explore').contains(e.target)) expand(false);
  if (!menu.contains(e.target) && !nav.contains(e.target) && nav.classList.contains('open')) setMenu(false);
}
document.addEventListener('focusin', dismiss);
document.addEventListener('click', dismiss);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (language.open) {
    language.open = false;
    language.querySelector('summary').focus();
  } else if (!dropdown.hidden) {
    expand(false);
    toggle.focus();
  } else if (nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const sections = $$('main > section');
const links = $$('nav a');
const showcase = $('#showcase');
const tabs = $$('.show-links a');
const routes = new Map();
for (const tab of tabs) {
  const panel = document.getElementById(tab.getAttribute('aria-controls'));
  const options = Array.from(panel.querySelectorAll('.areas a'));
  const view = { tab, panel, options };
  routes.set(tab.hash,view);
  for (const option of options) routes.set(option.hash, view);
}
let currentView, currentFilter, lastLocation;
function mark(link,active) {
  if (active) link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
}
function selectView(hash) {
  $('.steel-list .chosen')?.classList.remove('chosen');
  const view = routes.get(hash);
  if (!view) return;
  const {tab,panel,options} = view;
  currentView = tab.hash;
  const filter = options.find(a => a.hash === hash) || options[0];
  currentFilter = filter.hash;
  const all = currentFilter === currentView;
  for (const item of tabs) {
    mark(item,item===tab);
    document.getElementById(item.getAttribute('aria-controls')).hidden = item !== tab;
  }
  for (const option of options) mark(option,option===filter);
  for (const area of panel.querySelectorAll('.area')) area.hidden = area.id !== filter.getAttribute('aria-controls');
  const results = panel.querySelector('[aria-live]');
  if (results) {
    let count = 0;
    for (const entry of results.children) {
      entry.hidden = !all && entry.dataset.type !== currentFilter.slice(1);
      if (!entry.hidden) count++;
    }
    const inventory = panel.querySelector('.inventory');
    if (inventory) inventory.hidden = !all;
    results.classList.toggle('single',count===1);
    results.classList.toggle('pair-view',count===2);
  }
  activeNav();
}
function activeNav() {
  const pos = $('header').offsetHeight+Math.min(innerHeight * 0.26,190);
  let current = sections.filter(s=>s.getBoundingClientRect().top<=pos).pop() || sections[0];
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight-3) current=sections.at(-1);
  const onShowcase = current === showcase;
  const selection = onShowcase ? currentFilter : current.id;
  if (lastLocation === selection) return;
  lastLocation = selection;
  const target = onShowcase ? currentView : '#'+current.id;
  versions.forEach(a => { a.hash = current.id === 'home' ? '' : onShowcase ? currentFilter : current.id; });
  links.forEach(a => mark(a,a.hash === target));
  toggle.classList.toggle('active',onShowcase);
}
document.addEventListener('click',e=>{
  const a = e.target.closest('a');
  if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button>0) return;
  if (nav.contains(a)) { expand(false); setMenu(false); }
  if (!a.getAttribute('href').startsWith('#') || !routes.has(a.hash)) return;
  e.preventDefault();
  if (location.hash !== a.hash) history.pushState(null,'',a.hash);
  selectView(a.hash);
  if (a.hasAttribute('data-specs')) {
    const table = $('.steel-list');
    const row = table.querySelectorAll('dl > div')[a.dataset.specs];
    if (row) row.classList.add('chosen');
    const target = row || table;
    target.focus({preventScroll:true});
    target.scrollIntoView({block: row ? 'center' : 'start'});
    return;
  }
  if (a.classList.contains('product-link')) {
    routes.get(a.hash).options.find(link => link.hash===a.hash).focus({preventScroll:true});
  }
  if (!showcase.contains(a)) {
    routes.get(a.hash).tab.focus({preventScroll:true});
    showcase.scrollIntoView({block:'start'});
  } else if (showcase.getBoundingClientRect().top < $('header').offsetHeight - 8) {
    showcase.scrollIntoView({block:'start'});
  }
});
function restoreView() {
  if (routes.has(location.hash)) selectView(location.hash);
  else if (!currentView || location.hash==='#showcase') selectView('#products');
}
window.addEventListener('hashchange',restoreView);
window.addEventListener('scroll',activeNav,{passive:true});
window.addEventListener('resize',activeNav);
window.addEventListener('pageshow',activeNav);
restoreView();

const slides = $$('.slides img'), marks = $$('.marks button');
const hero = $('.hero'), playback = hero.querySelector('.autoplay');
let index = 0, timer;
let paused = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
function scheduleSlides() {
  clearTimeout(timer);
  playback.classList.toggle('paused',paused);
  playback.setAttribute('aria-label',paused ? playback.dataset.start : playback.dataset.pause);
  if (paused || document.hidden || !hero.isConnected) return;
  timer = setTimeout(() => {
    if (hero.isConnected && !document.hidden) showSlide(index+1);
  },5000);
}
playback.onclick = () => {
  paused = !paused;
  scheduleSlides();
};
document.addEventListener('visibilitychange',scheduleSlides);
window.addEventListener('pagehide',()=>clearTimeout(timer));
window.addEventListener('pageshow',scheduleSlides);
function showSlide(i) {
  index=(i+slides.length)%slides.length;
  $('.slide-count').textContent=String(index+1).padStart(2,'0');
  $('.slide-label').textContent=slides[index].dataset.caption;
  slides.forEach((s,j) => {
    s.classList.toggle('on',j===index);
    s.setAttribute('aria-hidden',j!==index);
    marks[j].setAttribute('aria-pressed',j===index);
  });
  scheduleSlides();
}
marks.forEach((m,i)=>m.onclick=()=>showSlide(i));
$('.hero .next').onclick=()=>showSlide(index+1);
$('.hero .prev').onclick=()=>showSlide(index-1);
showSlide(0);
const viewer=$('#viewer'),big=$('#big');
let group=[], photoIndex=0;
function showPhoto(i) {
  photoIndex=(i+group.length)%group.length;
  const btn=group[photoIndex],pic=btn.querySelector('img');
  big.src=pic.src;
  big.alt=pic.alt;
  const imageOnly = btn.hasAttribute('data-image-only');
  viewer.classList.toggle('image-only', imageOnly);
  viewer.setAttribute('aria-labelledby',imageOnly ? 'big' : 'caption');
  $('#caption').textContent=imageOnly ? '' : (btn.dataset.title||pic.alt);
  $('#use').textContent=btn.dataset.info||'';
}
const photos=$$('.photo');
photos.forEach(btn=>{
  btn.setAttribute('aria-label',viewer.dataset.zoom+' '+(btn.dataset.title||btn.querySelector('img').alt));
  if (!btn.hasAttribute('data-image-only')) btn.insertAdjacentHTML('beforeend','<svg class="icon zoom" aria-hidden="true"><use href="#zoom"/></svg>');
  btn.onclick=()=>{
    const scope = btn.closest('.area, .machines, .products');
    group = scope ? Array.from(scope.querySelectorAll('.photo')).filter(b => !b.closest('[hidden]')) : [btn];
    $('dialog .prev').hidden = $('dialog .next').hidden = group.length < 2;
    showPhoto(group.indexOf(btn));
    viewer.showModal();
  };
});
$('dialog .next').onclick=()=>showPhoto(photoIndex+1);
$('dialog .prev').onclick=()=>showPhoto(photoIndex-1);
$('dialog .close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')showPhoto(photoIndex-1);
  if(e.key==='ArrowRight')showPhoto(photoIndex+1);
});
function swipe(el,change) {
  let x,y;
  el.addEventListener('touchstart', e=>{
    if(e.touches.length!==1){x=null;return}
    x=e.touches[0].clientX;y=e.touches[0].clientY;
  },{passive:true});
  el.addEventListener('touchend', e=>{
    if(x===null || e.touches.length) return;
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) change(dx<0?1:-1);
    x=null;
  },{passive:true});
}
swipe($('.hero'),delta=>showSlide(index+delta));
swipe(big,delta=>showPhoto(photoIndex+delta));
