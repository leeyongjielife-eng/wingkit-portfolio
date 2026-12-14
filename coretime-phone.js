(()=>{
for(const root of document.querySelectorAll('[data-phone-reader]')){
 const frame=root.querySelector('.phone-douyin-native'),screen=root.querySelector('.phone-reader-face'),open=root.querySelector('[data-open-live]');
 const tabs=[...root.querySelectorAll('[data-embed-url]')];
 if(!frame||!screen||!open||!tabs.length)continue;
 const previews=[...root.querySelectorAll('[data-owned-preview],[data-fan-preview]')];
 const extraLinks=[...root.querySelectorAll('[data-owned-extra]')];
 function showAlternate(tab){
   extraLinks.forEach(link=>{link.hidden=link.dataset.ownedExtra!==tab.dataset.previewKey;});
   if(!previews.length)return;
   const local=tab.hasAttribute('data-local-post');
   previews.forEach(el=>{el.hidden=!local||el.dataset.previewKey!==tab.dataset.previewKey;});
   const show=previews.some(el=>!el.hidden);
   screen.classList.toggle('show-owned-fallback',show);
   frame.tabIndex=show?-1:0;
   if(show)frame.setAttribute('aria-hidden','true');
   else frame.removeAttribute('aria-hidden');
 }
 const snapshots=[...root.querySelectorAll('[data-owned-snapshots] p')];
 let active=0;
 function layout(){
   const scale=screen.clientWidth/324;
   if(!scale)return;
   frame.style.setProperty('--player-scale',String(scale));
   if(root.hasAttribute('data-owned-reader')||root.hasAttribute('data-fit-reader'))frame.style.setProperty('--owned-player-height',String(Math.floor(screen.clientHeight*.925/scale))+'px');
 }
 layout();
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(layout).observe(screen);
 else window.addEventListener('resize',layout);
 function switchTo(i,focus){
   const index=(i+tabs.length)%tabs.length,tab=tabs[index];
   if(index!==active){
     showAlternate(tab);
     frame.title=tab.dataset.frameTitle;
     frame.src=tab.dataset.embedUrl;
     open.href=tab.dataset.livePost;
     snapshots.forEach((el,j)=>{el.hidden=j!==index||!el.textContent.trim();});
     tabs.forEach((t,j)=>{t.setAttribute('aria-pressed',String(j===index));t.tabIndex=j===index?0:-1;});
     active=index;
   }
   if(focus)tab.focus();
 }
 tabs.forEach((t,i)=>{
   t.addEventListener('click',()=>switchTo(i,false));
   t.addEventListener('keydown',e=>{
     if(e.key==='ArrowLeft'||e.key==='ArrowUp'||e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='Home'||e.key==='End'){
       e.preventDefault();
       const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:i+(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1);
       switchTo(next,true);
     }
   });
 });
 function applyHash(){
   const i=tabs.findIndex(t=>t.id&&'#'+t.id===location.hash);
   if(i>=0)switchTo(i,false);
 }
 applyHash();
 if(tabs.some(t=>t.id))window.addEventListener('hashchange',applyHash);
}
})();
