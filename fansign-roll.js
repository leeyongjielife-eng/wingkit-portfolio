(()=>{
 for(const s of document.querySelectorAll('.fansign-roll-section')){
  const r=s.querySelector('.fansign-roll-track'),prev=s.querySelector('[data-roll-prev]'),next=s.querySelector('[data-roll-next]');
  if(!r||!prev||!next)continue;
  const update=()=>{prev.disabled=r.scrollLeft<=2;next.disabled=r.scrollWidth-r.clientWidth-r.scrollLeft<=3};
  function move(direction){
   const card=r.firstElementChild;
   if(!card)return;
   const gap=parseFloat(getComputedStyle(r).columnGap)||0;
   r.scrollBy({left:direction*(card.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  r.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});update();
 }
})();

(()=>{
 for(const phone of document.querySelectorAll('[data-share-phone]')){
  const screen=phone.querySelector('.phone-reader-face'),frame=screen?.querySelector('iframe');
  if(!screen||!frame)continue;
  const fit=()=>{
   const scale=screen.clientWidth/324;
   if(scale>0){
    frame.style.setProperty('--player-scale',scale);
    frame.style.setProperty('--share-player-height',Math.ceil((screen.clientHeight*.94-1)/scale)+'px');
   }
  };
  fit();
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(screen);
  else addEventListener('resize',fit,{passive:true});
 }
})();
