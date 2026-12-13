(() => {
  const restartAtTop = sessionStorage.getItem('portfolio-project-restart') === '1';
  if (restartAtTop) {
    history.scrollRestoration = 'manual';
    sessionStorage.removeItem('portfolio-project-restart');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  const tr = window.siteI18n?.t ?? (value => value);
  const main = document.querySelector('main');
  const profile = document.querySelector('#about');
  const superinkSections = [...main.children].filter(node => node !== profile);

  const relic = document.createElement('div');
  relic.id = 'relic-project';
  relic.hidden = true;
  main.append(relic, profile);
  window.mountRelicProject(relic);
  window.siteI18n?.translate(relic);
  const nav = document.querySelector('.site-header nav');
  const switcher = document.createElement('button');
  switcher.className = 'studio-switch';
  switcher.type = 'button';
  document.querySelector('.project-code').prepend(switcher);
  const syncSwitcher = game => {
    switcher.textContent = game === 'relic' ? 'SuperInk ↗' : 'One More Relic ↗';
  };
  syncSwitcher('superink');
  switcher.addEventListener('click', () => {
    openProject(selected === 'relic' ? 'superink' : 'relic');
  });
  const navLabel=(en,zh)=>window.siteI18n?.language==='zh-CN'?zh:en;
  const updateNav=game=>{
    nav.innerHTML=`<a href="./#projects">${navLabel('Work','作品')}</a><button type="button" data-project="superink" aria-pressed="${game==='superink'}">SuperInk</button><button type="button" data-project="relic" aria-pressed="${game==='relic'}">One More Relic</button><a href="${game==='relic'?'#relic-gameplay':'#proof'}">${navLabel('Gameplay','实机演示')}</a><a href="${game==='relic'?'#relic-evidence':'#ink-evidence'}">${navLabel('Design','设计')}</a><a href="#about">${navLabel('About','关于我')}</a><a href="./assets/Yimo-Zheng-Resume.pdf?v=20261213-1" target="_blank" rel="noopener">${navLabel('Resume ↗','简历 ↗')}</a><a href="mailto:zhengyimo882@gmail.com">${navLabel('Contact','联系')}</a>`;
  };
  updateNav('superink');
  nav.addEventListener('click',event=>{
    const button=event.target.closest('[data-project]');if(!button)return;
    openProject(button.dataset.project);
  });
  const footerCopy = document.querySelector('footer p');
  const originalFooter = footerCopy.textContent;
  const originalTitle = document.title;
  const videoPlayer = document.querySelector('#video-player');
  let selected = 'superink';
  let suspendedVideo = null;
  let videoPlaceholder = null;

  function openProject(game) {
    if (game !== 'superink' && game !== 'relic') return;
    sessionStorage.setItem('portfolio-project', game);
    sessionStorage.setItem('portfolio-project-restart', '1');
    history.scrollRestoration = 'manual';
    // Drop section anchors so reloading cannot jump back to About or an old project.
    const destination=new URL(game==='relic'?'./one-more-relic.html':'./superink.html',location.href);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    location.assign(destination.href);
  }

  function selectGame(game) {
    selected = game;
    syncSwitcher(game);
    sessionStorage.setItem('portfolio-project', game);
    const isRelic = game === 'relic';
    superinkSections.forEach(section => { section.hidden = isRelic; });
    relic.hidden = !isRelic;
    document.body.classList.toggle('viewing-relic', isRelic);
    relic.dispatchEvent(new CustomEvent('project-visibility', { detail: { visible: isRelic } }));
    document.querySelector('[data-project-code]').textContent = tr(isRelic ? 'ONE MORE RELIC / 02' : 'SUPERINK / 01');
    updateNav(game);
    footerCopy.textContent = isRelic ? tr('One More Relic / 2D game prototype') : originalFooter;
    document.title = isRelic ? tr('Yimo Zheng — One More Relic') : originalTitle;
    // Remove a playing embed while its project is hidden, so its audio stops.
    const iframe = videoPlayer.querySelector('iframe');
    if (isRelic && iframe) {
      suspendedVideo = iframe;
      videoPlaceholder = document.createElement('span');
      iframe.replaceWith(videoPlaceholder);
    } else if (!isRelic && suspendedVideo) {
      suspendedVideo.src = suspendedVideo.src.replace('autoplay=1', 'autoplay=0');
      videoPlaceholder.replaceWith(suspendedVideo);
      suspendedVideo = null;
    }
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('scroll'));
  }
  relic.querySelector(".project-return").addEventListener("click", () => location.assign("./#projects"));
  const requestedProject=document.documentElement.dataset.project || new URLSearchParams(location.search).get('project');
  if(requestedProject==='superink'){selectGame('superink');}
  else if (!restartAtTop && location.hash.startsWith('#relic-')) {
    selectGame('relic');
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant',block:'start'}));
  } else if (requestedProject==='relic' || (!requestedProject && sessionStorage.getItem('portfolio-project') === 'relic')) {
    selectGame('relic');
  }
  if (restartAtTop) {
    const resetViewport = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.ScrollTrigger?.refresh();
      window.ScrollTrigger?.update();
      window.dispatchEvent(new Event('scroll'));
    };
    requestAnimationFrame(resetViewport);
    window.addEventListener('pageshow', resetViewport, { once: true });
  }
})();
