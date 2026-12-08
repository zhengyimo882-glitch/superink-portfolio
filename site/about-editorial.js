/* Pointer polish never changes text, layout, navigation or touch scrolling. */
(() => {
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.about-editorial [data-title-interaction]').forEach(region=>{
    let frame=0,point=null;
    const reset=()=>{
      if(frame)cancelAnimationFrame(frame);frame=0;point=null;
      region.classList.remove('title-active');
      ['--title-dx','--title-dy','--title-light-x','--title-light-y'].forEach(name=>region.style.removeProperty(name));
    };
    const paint=()=>{
      frame=0;if(!point||!fine.matches||reduced.matches)return;
      const r=region.getBoundingClientRect();
      const x=Math.min(1,Math.max(0,(point.x-r.left)/r.width));
      const y=Math.min(1,Math.max(0,(point.y-r.top)/r.height));
      region.style.setProperty('--title-light-x',`${x*100}%`);
      region.style.setProperty('--title-light-y',`${y*100}%`);
      region.style.setProperty('--title-dx',`${(x-.5)*5}px`);
      region.style.setProperty('--title-dy',`${(y-.5)*3}px`);
      region.classList.add('title-active');
    };
    region.addEventListener('pointermove',e=>{
      if(!fine.matches||reduced.matches||e.pointerType==='touch')return;
      point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(paint);
    },{passive:true});
    region.addEventListener('pointerleave',reset);
    region.addEventListener('pointercancel',reset);
    fine.addEventListener('change',reset);reduced.addEventListener('change',reset);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  });
})();
