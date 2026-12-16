(()=>{
 const video=document.querySelector('.film video'), control=document.querySelector('#toggle');
 const hero=document.querySelector('.hero');
 const progress=document.querySelector('.duration div');
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),portrait=matchMedia('(max-aspect-ratio: 1/1)');
 let wanted=!motion.matches, visible=true, frame;
 const showState=()=>{
   const playing=!video.paused&&!video.ended;
   control.classList.toggle('playing',playing);
   control.setAttribute('aria-label',playing?'영상 일시정지':'영상 재생');
   cancelAnimationFrame(frame);
   const draw=()=>{
     progress.style.transform='scaleX('+(video.currentTime/video.duration||0)+')';
     if(!video.paused)frame=requestAnimationFrame(draw);
   };
   draw();
 };
 function playIfNeeded(){
   if(wanted&&visible&&!document.hidden){
     video.muted=true;
     video.play().catch(e=>{if(e.name!=='AbortError'){wanted=false;showState()}});
   }else video.pause();
 }
 video.addEventListener('playing',()=>{video.classList.add('ready');showState()});
 video.addEventListener('pause',showState);
 video.addEventListener('error',()=>{control.parentNode.hidden=true;video.classList.remove('ready')});
 control.onclick=()=>{wanted=video.paused;playIfNeeded()};
 motion.addEventListener('change',()=>{wanted=!motion.matches;playIfNeeded()});
 portrait.addEventListener('change',()=>{video.classList.remove('ready');video.load();playIfNeeded()});
 document.addEventListener('visibilitychange',playIfNeeded);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playIfNeeded()}).observe(hero);
 control.parentNode.hidden=false;
 playIfNeeded();
})();
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px 5% 0px'});
  for(const el of document.querySelectorAll('.reveal')) observer.observe(el);
})();

// Each half starts at six o’clock. The base SVG is complete without JavaScript.
(() => {
  const group = document.querySelector('#experience .numbers');
  if (!group || !('IntersectionObserver' in window)) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  const last = group.querySelector('div:last-child path:last-child');
  function finish() {
    observer.disconnect();
    group.removeAttribute('data-rings');
    last.removeEventListener('animationend', finish);
    reduce.removeEventListener('change', finish);
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .25)) return;
    observer.disconnect();
    group.dataset.rings = 'draw';
  }, {threshold: .25});

  group.dataset.rings = 'ready';
  last.addEventListener('animationend', finish);
  reduce.addEventListener('change', finish);
  observer.observe(group);
})();
