(()=>{const oldHash=location.hash;if(/^#(relic-|ink-|proof$|hero$|intent$|experience$|recognition$|combat-story$|loop$)/.test(oldHash)){location.replace((oldHash.startsWith('#relic-')?'./one-more-relic.html':'./superink.html')+(['#proof','#relic-gameplay'].includes(oldHash)?'':'?view=experience')+oldHash);return;}document.documentElement.classList.add('js');const button=document.querySelector('.home-menu'),nav=document.querySelector('#home-nav'),toggle=document.querySelector('.home-language');function close(){nav.classList.remove('is-open');button.setAttribute('aria-expanded','false');}button.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){close();button.focus();}});let language='en';try{language=localStorage.getItem('portfolio-language')==='zh-CN'?'zh-CN':'en';}catch{}function translate(){
    const zh=language==='zh-CN';
    for(const [selector,en,cn] of [
      ['#home-nav','Primary navigation','主导航'],
      ['.game-reel','Gameplay','实机预览'],
      ['.ink-work .work-cover','Explore SuperInk','查看 SuperInk'],
      ['.relic-work .work-cover','Explore One More Relic','查看《见好不收》']
    ])document.querySelector(selector)?.setAttribute('aria-label',zh?cn:en);
    document.querySelector('.ink-work img').alt=zh?'SuperInk 实机画面':'SuperInk gameplay preview';
    document.querySelector('.relic-work img').alt=zh?'《见好不收》古墓探索实机画面':'One More Relic tomb exploration gameplay';
    document.documentElement.lang=language;window.updatePersonNames?.(language);document.querySelectorAll('[data-en][data-zh]').forEach(el=>el.textContent=language==='zh-CN'?el.dataset.zh:el.dataset.en);toggle.textContent=language==='zh-CN'?'EN':'中文';toggle.setAttribute('aria-label',language==='zh-CN'?'Switch to English':'切换为中文');document.title=language==='zh-CN'?'郑以墨 · Yimo Zheng — 玩法设计与技术策划':'Yimo Zheng — Gameplay & Technical Designer';}toggle.addEventListener('click',()=>{language=language==='en'?'zh-CN':'en';try{localStorage.setItem('portfolio-language',language);}catch{}translate();});translate();})();

;(() => {
  const reel = document.querySelector('.game-reel');
  if (!reel) return;
  const games = [
    {id:'B_fIuysQRdc',frames:['objective-inscribe','weapon-manifest','slide-engage','advance-to-objective']},
    {id:'JUIhE9zRpBk',frames:['relic/gameplay-tomb-before-candle','relic/gameplay-tomb-portal','relic/gameplay-cellar']}
  ];
  const tabs = [...reel.querySelectorAll('.reel-switch button')];
  const play = reel.querySelector('.reel-play'), image = play.querySelector('img');
  const pause = reel.querySelector('.reel-pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let game = 0, frame = 0, timer, visible = false, paused = motion.matches;
  function update(){
    clearInterval(timer);
    pause.dataset.en = paused ? 'Resume preview' : 'Pause preview';
    pause.dataset.zh = paused ? '继续预览' : '暂停预览';
    pause.textContent = document.documentElement.lang.startsWith('zh') ? pause.dataset.zh : pause.dataset.en;
    if (!visible || paused || document.hidden || play.hidden) return;
    timer = setInterval(() => {
      frame = (frame+1)%games[game].frames.length;
      image.src = './assets/'+games[game].frames[frame]+'.webp';
    }, 2600);
  }
  tabs.forEach((button,i)=>button.addEventListener('click',()=>{
    reel.querySelector('iframe')?.remove();
    play.hidden = pause.hidden = false;
    game=i;frame=0;
    image.src='./assets/'+games[i].frames[0]+'.webp';
    reel.querySelector('a').href='https://youtu.be/'+games[i].id;
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed', String(i===j)));
    update();
  }));
  play.addEventListener('click',()=>{
    const player=document.createElement('iframe');
    player.title=tabs[game].textContent+(document.documentElement.lang.startsWith('zh')?' · 实机演示':' · Gameplay');
    player.allow='autoplay; fullscreen; picture-in-picture';
    player.src='https://www.youtube-nocookie.com/embed/'+games[game].id+'?autoplay=1&playsinline=1';
    play.hidden=pause.hidden=true;
    play.after(player);player.focus();update();
  });
  pause.addEventListener('click',()=>{paused=!paused;update();});
  motion.addEventListener('change',()=>{paused=motion.matches;update();});
  document.addEventListener('visibilitychange',update);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();}).observe(reel);
})();
