/* Content: supplied resume (implementation), Prototype MDD v0.1 and Relic GDD
   v0.2 (design intent). Planned validation is explicitly separated from results. */
(() => {
  const t = (en, zh) => window.siteI18n?.language === 'zh-CN' ? zh : en;
  const relic = document.body.classList.contains('viewing-relic');
  const game = relic ? 'relic' : 'superink';
  const params = new URLSearchParams(location.search);
  const isExperienceAnchor = () => relic && /^#relic-(?!gameplay)/.test(location.hash);
  const legacyExperience = isExperienceAnchor();
  const immersive = relic && (params.get('view') === 'experience' || (!params.has('view') && legacyExperience));
  const main = document.querySelector('main');
  const root = relic ? document.querySelector('#relic-project') : main;
  const video = document.querySelector(relic ? '#relic-gameplay' : '#proof');
  const experienceId = 'relic-intro';
  const pageURL = relic ? './one-more-relic.html' : './superink.html';
  const experienceURL = pageURL+'?view=experience#'+experienceId;
  const readURL = pageURL+'#case-overview';
  window.addEventListener('hashchange', () => {
    if (!immersive && isExperienceAnchor()) {
      const target=new URL(location.href);target.searchParams.set('view','experience');location.replace(target.href);
    }
  });
  const data = relic ? {
    name: t('One More Relic','见好不收'), tag: t('EXPLORATION / EXTRACTION / FOLK HORROR', '探索 / 撤离 / 民俗微恐'),
    pitch: t('Make leaving a decision the player owns.', '见好就收，还是再拿一件？'),
    intro: t('A browser-playable tomb exploration prototype. Carry limited relics out, restore and appraise them, then decide what is worth another trip.', '一款可以直接在浏览器中试玩的古墓探索原型。下墓寻找古物，带回店里清理、鉴定；背包只有两个位置，每次深入都要想好带什么、何时走。'),
    role: t('Solo Developer & Technical Designer', '独立开发者 / 技术策划'), period: t('Jul–Sep 2026', '2026 年 7–9 月'), stack: 'Phaser 3 · TypeScript · Vite · WebGL',
    scope: t('Playable vertical slice', '核心流程可玩版本'),
    own: t('Exploration and extraction loop, six-state encounters, directional lighting, restoration and appraisal, and a repeatable art pipeline.', '我负责探索与撤离流程、包含六种状态的灵异遭遇系统、定向照明、古物清理与鉴定，并建立了统一美术风格的制作流程。'),
    systemTitle: t('Light is an information system.', '用光线引导探索。'),
    systemIntro: t('Mouse-directed lighting combines cone tests with wall occlusion. What the player can discover depends on both where they aim and what the room hides.', '手电跟随鼠标转动，只有光照范围内、且未被墙壁挡住的目标才会显露。玩家需要主动观察，才能发现房间里的线索。'),
    steps: [
      [t('Aim the light', '转动手电'), t('Player direction defines the search area.', '根据玩家的照明方向确定搜索范围。')],
      [t('Test the cone', '检测锥形范围'), t('Check whether a point lies inside the illuminated region.', '判断目标是否位于照明范围内。')],
      [t('Check occlusion', '检查遮挡'), t('Walls can block a point that is otherwise inside the cone.', '即使位于光锥内，目标也可能被墙体遮挡。')],
      [t('Reveal information', '揭示信息'), t('Visibility supports discovery and encounter pacing.', '控制哪些线索被看见，以及危险何时出现。')]
    ],
    boundary: t('Alongside lighting, a six-state encounter loop structures supernatural events. The prototype also connects extraction to restoration, appraisal and shop progression.', '灵异事件由六种状态组成的系统驱动；探索结束后，可以带着古物回店里清理、鉴定，继续推进店铺流程。'),
    decisions: [
      [t('01 / Risk without a danger meter', '01 / 让环境提示危险'), t('An explicit greed percentage would turn uncertainty into a calculation.', '如果直接显示危险百分比，玩家容易只盯着数字计算，探索中的不确定感就会减弱。'), t('Keep an identifiable exit and readable rewards; communicate danger through the environment.', '让玩家知道出口在哪、有什么值得带走，再用环境线索提醒危险。'), t('Tradeoff: ambiguity creates tension, but cues still need to make failure understandable.', '需要平衡：危险不能一眼看穿，但出事后，玩家也应该明白自己漏掉了什么线索。')],
      [t('02 / A small inventory creates a choice', '02 / 背包越小，越需要取舍'), t('Unlimited carrying removes the reason to compare discoveries.', '如果所有东西都能带走，玩家就不必考虑哪件更值得留下。'), t('The playable slice uses a carry capacity of two and connects loot to restoration and appraisal.', '当前版本最多携带两件古物，带回店后可以继续清理和鉴定。'), t('Tradeoff: each item matters more, while repeated trips can become friction. This needs playtesting.', '需要验证：限量携带让选择更重要，但频繁往返会不会变成重复劳动？')]
    ],
    evidence: t('Browser-playable exploration → extraction → restoration → appraisal → shop loop; six-state encounters; cone and occlusion checks. Key scenes were checked in-browser for blocking errors, with periodic mentor reviews.', '浏览器版本已打通探索、撤离、清理、鉴定和店铺流程，并实现灵异遭遇、光照范围与墙体遮挡检测。我在浏览器中检查了关键场景是否能正常推进，也定期接受导师评审。'),
    iteration: t('Stock assets used different perspectives, so props looked out of place in the shop. I set a shared art brief and checked cleaned assets in the game scene before reusing the process for other props.', '现成素材的透视不一致，放进店铺后显得突兀。我先统一风格与透视要求，清理素材后放回游戏场景检查，再把这套流程用于其他道具。'),
    next: t('Next validation: can first-time players explain what they can keep by leaving, and identify the clue that made them stay? The full seven-tomb campaign remains outside the demonstrated slice.', '接下来想通过试玩确认：新玩家是否知道现在撤离能带走什么，又是什么让他们决定继续？目前展示的是核心流程，尚未实现完整的七座墓穴。'),
    watch: t('Watch for the light cone, room visibility, item decisions and the return to appraisal.', '可以留意手电如何照亮房间、玩家如何选择古物，以及回店后的鉴定过程。')
  } : {
    name: 'SuperInk', tag: t('SYSTEMIC FPS / DRAW-TO-WEAPON', '绘画生成武器 / 第一人称射击'),
    pitch: t('Turn a drawn gesture into a combat decision.', '亲手画出武器，再用它投入战斗。'),
    intro: t('A first-person shooter where you spend ink to draw temporary weapons under pressure.','一款在交火中消耗墨水、绘制临时武器的第一人称射击原型。'),
    role: t('Solo Technical Designer & Gameplay Programmer', '独立技术策划 / 玩法程序'), period: t('May–Aug 2026', '2026 年 5–8 月'), stack: 'Unity 6 · C# · URP',
    scope: t('Single-player FPS prototype', '单人 FPS 原型'),
    watch: t('Watch for drawing input, weapon creation and the transition back into shooting.', '重点观察绘画输入、武器生成，以及切回射击的衔接。')
  };
  document.body.classList.add('case-page');
  document.body.classList.toggle('case-immersive', immersive);
  const lead = document.createElement('section');
  lead.id = 'case-overview'; lead.className = 'case-section case-lead';
  lead.tabIndex=-1;
  const skip=document.createElement('a');skip.className='case-skip';skip.href='#case-overview';skip.textContent=t('Skip to project content','跳转到项目内容');document.body.prepend(skip);
  lead.innerHTML = `<p class="case-eyebrow">${data.tag}</p><h1>${data.name}</h1><p class="case-pitch">${data.pitch}</p><p class="case-intro">${data.intro}</p><dl class="case-facts">${[[t('ROLE / TEAM','职责 / 团队'),data.role+' · '+t('1 person','1 人')],[t('DEVELOPMENT','开发时间'),data.period],[t('ENGINE / TOOLS','引擎 / 工具'),data.stack],[t('SCOPE','范围'),data.scope]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="case-actions"><a class="case-primary" href="#${video.id}">${t('Watch gameplay','观看实机')} ↓</a><a href="#case-system">${t('Technical breakdown','技术拆解')} ↓</a>${relic?`<a href="${experienceURL}">${t('Interactive experience','进入互动体验')} ↗</a>`:''}</div>`;

  const study = document.createElement('section'); study.className = 'case-section case-study';
  if(!relic) buildInkStudy(study,t);
  else   study.innerHTML = `<section id="case-system" class="case-chapter"><p class="case-eyebrow">02 / ${t('SYSTEMS & OWNERSHIP','系统与职责')}</p><h2>${data.systemTitle}</h2><p class="case-intro">${data.systemIntro}</p><ol class="case-pipeline">${data.steps.map(([a,b],i)=>`<li><span>0${i+1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol><div class="case-ownership"><h3>${t('What I built','我负责的内容')}</h3><p>${data.own}</p><p>${data.boundary}</p></div></section><section id="case-decisions" class="case-chapter"><p class="case-eyebrow">03 / ${t('DESIGN TRADEOFFS','设计取舍')}</p><h2>${t('The choices behind the prototype.','开发中做过哪些取舍？')}</h2><div class="case-decisions">${data.decisions.map(([a,b,c,d])=>`<article><h3>${a}</h3><dl><dt>${t('Problem','问题')}</dt><dd>${b}</dd><dt>${t('Decision','决策')}</dt><dd>${c}</dd><dt>${t('Cost / open question','取舍与待验证问题')}</dt><dd>${d}</dd></dl></article>`).join('')}</div></section><section id="case-validation" class="case-chapter"><p class="case-eyebrow">04 / ${t('VALIDATION & ITERATION','验证与迭代')}</p><h2>${t('What the prototype demonstrates.','做到了哪一步，还要验证什么？')}</h2><div class="case-validation"><article><h3>${t('Implemented & checked','已实现与验证')}</h3><p>${data.evidence}</p></article><article><h3>${relic?t('Iteration · Art direction','迭代 · 美术方向'):t('Iteration · Prototype scope','迭代 · 原型范围')}</h3><p>${data.iteration}</p></article><article><h3>${t('Next validation','下一步验证')}</h3><p>${data.next}</p></article></div></section>`;
  root.prepend(lead); lead.after(video); video.after(study);
  let demo;
  if (relic) {
    const url = window.RELIC_CONFIG?.links.demoUrl;
    if (url && /^https:\/\//.test(url)) {
      demo = document.createElement('a'); demo.href=url; demo.target='_blank'; demo.rel='noopener';
      demo.textContent=t('Play in browser ↗','直接试玩 ↗');
      demo.className='case-primary';
      const actions=lead.querySelector('.case-actions');
      actions.querySelector('.case-primary').classList.remove('case-primary');
      actions.lastElementChild.remove();
      actions.prepend(demo);
    }
  }
  video.classList.add('case-video');
  const videoHeading = document.createElement('header'); videoHeading.className = 'case-video-heading';
  videoHeading.innerHTML = `<p class="case-eyebrow">${relic?'01 / ':''}${t('GAMEPLAY','实机演示')}</p><h2>${t('See the loop in action.','看看实际怎么玩。')}</h2><p>${data.watch}</p>`;
  video.prepend(videoHeading);
  if(!relic){const external=document.createElement('a');external.className='case-video-external';external.href='https://youtu.be/B_fIuysQRdc';external.target='_blank';external.rel='noopener';external.textContent=t('Watch on YouTube ↗','在 YouTube 观看 ↗');videoHeading.append(external);}
  // Video and case-study text are immediately readable, independent of reveals.
  video.querySelectorAll('.rr-reveal,.scroll-reveal').forEach(el=>el.classList.remove('rr-reveal','scroll-reveal'));
  const experience = document.createElement('section'); experience.id = 'case-experience'; experience.className = 'case-section case-experience';
  if(relic)experience.innerHTML = `<div><p class="case-eyebrow">05 / ${t('INTERACTIVE EXPERIENCE','互动体验')}</p><h2>${t('Explore the idea through interaction.','亲手试一试。')}</h2><p>${t('A web interpretation of the game’s ideas. The gameplay video above shows the actual prototype.','下面是围绕核心玩法制作的网页互动，实际游戏画面可查看上方视频。')}</p></div><a class="case-primary" href="${immersive?readURL:experienceURL}">${immersive?t('Return to quick read','返回快速阅读'):t('Enter the experience','进入互动体验')} ↗</a>`;
  if(demo && !immersive){
    const play=demo.cloneNode(false);
    play.className='case-primary';
    play.textContent=t('Play in browser ↗','直接试玩 ↗');
    experience.querySelector('a').replaceWith(play);
    experience.querySelector('h2').textContent=t('Play One More Relic.','试玩《见好不收》');
    experience.querySelector('p:not(.case-eyebrow)').textContent=t('The game opens in a new tab. Select Start, then choose your language.','游戏将在新标签页打开。点击「开始」后即可选择语言。');
  }
  if(relic)study.after(experience);
  const interactiveIds = relic ? ['relic-intro','relic-objects','relic-fear','relic-shop','relic-artwork'] : [];
  interactiveIds.forEach(id=>{const el=document.getElementById(id);if(el){el.hidden=!immersive;root.append(el);}});
  const profile=document.querySelector('#about');
  if(profile)profile.hidden=true;
  const end=document.createElement('section');end.className='case-section case-end';
  end.innerHTML=`<p class="case-eyebrow">${t('CONTINUE EXPLORING','继续了解')}</p><h2>${t('More work. Same designer.','再看看其他作品。')}</h2><div class="case-actions"><a href="./#about">${t('About Yimo','关于郑以墨')} ↗</a><a href="./assets/Yimo-Zheng-Resume.pdf?v=20261213-1" target="_blank" rel="noopener">${t('Resume','简历')} ↗</a><a href="mailto:zhengyimo882@gmail.com">${t('Contact','联系')} ↗</a></div>`;
  if(!immersive){
    const next=document.createElement('a');
    next.className='case-primary case-next';
    next.href=relic?'./superink.html':'./one-more-relic.html';
    next.textContent=t('Next project','下一个项目')+' → '+(relic?'SuperInk':t('One More Relic','见好不收'));
    end.querySelector('.case-actions').prepend(next);
  }
  root.append(end);
  const nav=document.querySelector('.site-header nav');
  nav.innerHTML=`${[['case-overview','Overview','概况'],[video.id,'Gameplay','实机'],...(relic ? [['case-system','Systems','系统'],['case-decisions','Decisions','取舍']] : [['case-loop','Core Loop','核心循环'],['case-system','Combat & Drawing','战斗与绘画'],['case-decisions','Tradeoffs','取舍']]),['case-validation','Validation','验证'],...(relic ? [['case-experience','Experience','体验']] : [])].map(([id,en,zh])=>`<a href="#${id}">${t(en,zh)}</a>`).join('')}`;
  document.querySelector('footer a[href="#about"]')?.setAttribute('href','./#about');
  const modeLink=document.createElement('a');modeLink.className='case-mode-link';
  modeLink.href=immersive?readURL:experienceURL;
  modeLink.textContent=immersive?t('Quick read ↗','快速阅读 ↗'):t('Interactive ↗','互动展示 ↗');
  modeLink.setAttribute('aria-label',immersive?t('Return to the project case study','返回项目复盘'):t('Open the interactive project experience','打开项目互动展示'));
  if(relic)nav.append(modeLink);
  // Keep Home available even when the mobile navigation is collapsed.
  const home=document.createElement('a');home.className='project-home';home.href='./#home';home.textContent=t('← Home','← 首页');
  document.querySelector('.site-header .identity').after(home);
  if(!relic && !immersive){
    const loop=document.createElement('section');
    loop.id='case-loop';loop.className='case-section';loop.setAttribute('aria-labelledby','cl-title');
    video.after(loop);
    mountCreationLoop(loop,t);
    const shortcut=lead.querySelector('a[href="#case-system"]');
    shortcut.href='#case-loop';shortcut.textContent=t('Core loop ↓','核心循环 ↓');
  }
  if(relic && !immersive){
    const measurement=document.createElement('details');
    measurement.className='case-benchmark';
    const summary=document.createElement('summary');
    summary.textContent=t('Performance test · Method and results','性能测试 · 方法与结果');
    const result=document.createElement('p');
    result.textContent=t('A batch of 100,000 encounter simulations took 8.1 ms. Each reset the state machine and ran six transitions without rendering, audio or event listeners.','10 万次遭遇模拟耗时 8.1 毫秒。每次重置状态机并执行六次状态转换，不含渲染、音频和事件监听器。' );
    const method=document.createElement('p');
    method.textContent=t('Median of 31 warmed-up batches · Node.js 24.24 · Linux x64. This measures code execution only. Player completion times and success rates remain unmeasured.','Node.js 24.24 · Linux x64，预热后取 31 批耗时的中位数。仅测量代码执行时间，尚未统计真人完成时间和成功率。');
    const source=document.createElement('a');
    source.href='https://github.com/zhengyimo882-glitch/superink-portfolio/blob/main/benchmark.cjs';
    source.textContent=t('View test script ↗','查看测试脚本 ↗');
    source.target='_blank';source.rel='noopener';
    measurement.append(summary,result,method,source);
    study.querySelector('#case-validation').append(measurement);
    const system=study.querySelector('#case-system');
    const diagram=document.createElement('figure');
    diagram.className='system-map';
    const heading=document.createElement('figcaption');
    heading.textContent=t('Encounter states · Select a state to inspect its transitions','遭遇状态图 · 选择状态查看触发条件');
    diagram.append(heading);
    if(relic){
      // Mirrors TombEncounterSystem.takeCritical, placeCritical and updatePlayerPosition.
      const states=['Dormant','Remembering','Following','Manifesting','Appeased','Provoked'];
      const names=['沉寂','记忆','跟随','显现','平息','激怒'];
      const label=i=>t(states[i],names[i]+' · '+states[i]);
      const edges=[
        [[1,t('Take the offering for the first time','首次取走关键供品')]],
        [[2,t('Move far enough away or place it in the wrong slot','带离原位一定距离，或放错位置')],[0,t('Return it to the original slot early','提前放回原位')]],
        [[3,t('Enter the return corridor','进入回程走廊')],[0,t('Return it before the apparition appears','显现前放回原位')]],
        [[4,t('Return it to its original slot to unlock the exit','放回原位，解锁出口')]],
        [[5,t('Take it again and the exit locks','再次取走，出口重新锁定')]],
        [[4,t('Put it back to reopen the exit','重新放回原位，再次解锁出口')]]
      ];
      const row=document.createElement('div');row.className='flow-row';
      const detail=document.createElement('div');detail.className='flow-detail';detail.setAttribute('aria-live','polite');
      const controls=states.map((state,i)=>{
        const b=document.createElement('button');b.type='button';b.textContent=label(i);
        b.addEventListener('click',()=>select(i));row.append(b);return b;
      });
      function select(i){
        controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
        detail.replaceChildren();
        for(const [to,trigger] of edges[i]){
          const line=document.createElement('div');
          const target=document.createElement('button');target.type='button';
          target.textContent='→ '+label(to);
          target.addEventListener('click',()=>{select(to);controls[to].focus({preventScroll:true});});
          line.append(trigger+' ',target);detail.append(line);
        }
      }
      diagram.append(row,detail);
      const note=document.createElement('p');
      note.textContent=t('Return the offering early and the encounter resets. Return it after the apparition appears and the exit opens.','提前归还供品会重置遭遇。等它显现后再归还，出口才会打开。');
      diagram.append(note);select(1);
      system.querySelector('.case-ownership').after(diagram);
    }
    const more=document.createElement('div');more.className='case-section mobile-context';
    video.after(more);
    const small=matchMedia('(max-width:760px)');
    const fragments=[...lead.querySelectorAll('.case-intro,.case-facts')].map(el=>{
      const slot=document.createComment('desktop position');el.before(slot);return {el,slot};
    });
    function arrange(){
      more.hidden=!small.matches;
      for(const {el,slot} of fragments)small.matches?more.append(el):slot.after(el);
    }
    small.addEventListener('change',arrange);arrange();
  }
  if(immersive)window.layoutProjectExperience?.({root,lead,study,video,experience,end,nav,relic,t,experienceId});
  document.querySelector('.identity > span > small').textContent=data.name+' · '+(immersive?t('INTERACTIVE','互动展示'):t('CASE STUDY','项目复盘'));
  if(location.hash==='#about')location.replace('./#about');
  const profileLink=document.querySelector('footer a[href="./#about"]');
  if(profileLink)profileLink.textContent=t('About Yimo','关于郑以墨');
  nav.setAttribute('aria-label',t('Project navigation','项目导航'));
  document.title=`${data.name} — ${t("Yimo Zheng","郑以墨 · Yimo Zheng")} · ${immersive?t('Interactive experience','互动展示'):t('Project case study','项目复盘')}`;
  document.querySelector('meta[name="description"]').content=data.intro;
  if(!relic){main.hidden=false;document.querySelector('footer').hidden=false;}
  window.dispatchEvent(new Event('case-view-ready'));
  window.dispatchEvent(new Event('resize'));
  window.ScrollTrigger?.refresh();
})();


function buildInkStudy(study,t){
  const scenes=[...document.getElementById('ink-scenes').content.querySelectorAll('figure')];
  function chapter(id,n,en,zh){
    const section=document.createElement('section');
    section.className='case-chapter ink-chapter';
    section.id=id;
    section.innerHTML='<h2><span>'+n+'</span>'+t(en,zh)+'</h2>';
    study.append(section);
    return section;
  }
  function scene(section,i,alt,title,paragraphs){
    const figure=scenes[i];
    figure.querySelector('img').alt=alt;
    figure.querySelector('figcaption').textContent=i===3?t('Concept Art · Original multiplayer design · Unbuilt','概念图 · 早期多人占点设计 · 未实现'):t('Concept art','概念图');
    const row=document.createElement('article');
    row.className='ink-scene';
    row.innerHTML='<div><h3>'+title+'</h3>'+paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</div>';
    row.append(figure);
    section.append(row);
  }
  const combat=chapter('case-system','02','Combat & Drawing','战斗与绘画流程');
  scene(combat,0,t('Advancing toward the objective with a brush in hand.','玩家持笔向目标点推进。'),t('One more shot or a moment to draw?','再开一枪，还是先找掩体？'),[
    t('I’m crossing open ground under fire. My weapon is nearly spent. I could keep shooting, but if it disappears out here, I’ll have to draw in the open.','我正冒着火力穿过空地，手里的枪快耗尽了。如果继续射击，我可能得在敌人眼前停下来画下一把枪。'),
    t('I duck behind cover, check my ink and pick a pattern for close range. The enemy is closing in. Every extra stroke costs time I could spend aiming.','我退回掩体，查看墨水，选了一个适合近战的图案。敌人越来越近，每多花一秒描准笔画，就少一秒瞄准的时间。')
  ]);
  scene(combat,1,t('A weapon taking shape in ink.','墨水凝聚成武器。'),t('The sketch was fast. The gun is unstable.','画得够快，枪却不太稳。'),[
    t('The game recognizes my pattern, grades the strokes and spends ink to equip the weapon. I rushed the drawing, so I can’t count on a steady shot.','系统识别出图案，评估笔画质量，消耗墨水生成并装备武器。刚才画得太急，这把枪的稳定性打了折扣。'),
    t('I could spend more ink to redraw. Instead, I stay behind cover and fire when the enemy comes close. That leaves ink for the next encounter.','我可以再花一份墨水重画。这次我选择守住掩体，等敌人靠近再开火，把墨水留给下一场交战。')
  ]);
  const cues=[t('Creation vs. exposure','创造时机与暴露风险'),t('Speed vs. accuracy','速度与精度'),t('Firepower now vs. ink later','眼前的火力与后续的墨水')];
  combat.querySelectorAll('article').forEach((row,i)=>{
    const title=row.querySelector('h3');
    title.insertAdjacentHTML('beforebegin','<small>'+cues[i]+'</small>');
    if(i)row.querySelector('p:last-child').insertAdjacentHTML('afterbegin','<strong>'+cues[2]+'</strong> ');
  });
  const credit=document.createElement('p');
  credit.className='ink-credit';
  credit.textContent=t('In Unity and C#, I built pattern recognition, the ink economy and weapon generation, then connected them to inventory and ammo. Akila FPS Framework provided movement and camera controls.','我用 Unity 和 C# 实现图案识别、墨水经济和武器生成，并对接背包与弹药系统。移动与镜头控制基于 Akila FPS Framework。');
  const drawer=document.createElement('details');
  drawer.id='case-lab';
  drawer.innerHTML='<summary>'+t('Try drawing a weapon yourself.','亲手试试绘制一把武器。')+'</summary>';
  combat.append(credit,drawer);
  const lab=document.getElementById('recognition');
  lab.classList.add('case-live-lab');
  lab.querySelector('.section-label').remove();
  lab.querySelector('h2').textContent=t('How steady is your sketch?','你的笔画够稳吗？');
  lab.querySelector('.proof-copy > p').textContent=t('Trace the outline, then analyze your drawing. This simplified web simulation illustrates combat choices. Its scores apply only to this demo.','沿参考图案描画，再点击识别。这是简化的网页模拟，评分仅适用于本演示。');
  drawer.append(lab);
  drawer.addEventListener('toggle',()=>window.dispatchEvent(new Event('resize')));
  function revealLab(){if(location.hash==='#case-lab')drawer.open=true;}
  addEventListener('hashchange',revealLab);
  revealLab();

  const trade=chapter('case-decisions','03','Design Tradeoffs','开发取舍');
  const labels=[t('Problem','问题'),t('Alternatives','选择'),t('Decision','决策'),t('Consequence','影响')];
  function choice(i,alt,title,points){
    scene(trade,i,alt,title,points.map((body,j)=>'<b>'+labels[j]+'</b><span>'+body+'</span>'));
  }
  choice(2,t('Sliding into a firing position.','玩家滑铲进入射击位置。'),t('How much should a good drawing buy?','画得准，应该奖励多少？'),[
    t('A large damage bonus could settle a fight before the first shot.','过高的伤害加成可能让胜负在开枪前就已分晓。'),
    t('Reward precision with more damage, or make the weapon easier to create and control.','可以提高伤害，也可以让武器更容易生成和操控。'),
    t('I put most of the reward into stability and creation efficiency.','我把主要奖励放在武器稳定性和生成效率上。'),
    t('The payoff is subtler. Movement, positioning and aim still decide whether the shot lands.','精准绘画的回报没那么直观，但移动、站位和瞄准依然决定能否命中。')
  ]);
  choice(3,t('Early multiplayer concept showing a player marking an objective.','早期多人占点概念图。'),t('What could a solo prototype prove?','单人原型能验证什么？'),[
    t('Networking and a full roster competed for time with the first playable build.','联机和完整角色阵容会挤占首个可玩版本的开发时间。'),
    t('Build a broader multiplayer slice or finish one complete solo combat loop.','铺开多人玩法，或先打通一次完整的单人战斗。'),
    t('After a mentor review, I cut multiplayer and the full roster.','导师评审后，我砍掉了联机和完整角色阵容，优先完成单人原型。'),
    t('I could play from the first stroke to the last shot. Team tactics and roster balance remain untested.','我能从落笔一直玩到最后一发子弹，但还无法验证团队战术与角色平衡。')
  ]);
  const checks=chapter('case-validation','04','Validation & Iteration','验证与迭代');
  const list=document.createElement('dl');
  [
    [t('Recognition Tests','识别测试'),t('Tested','已验证'),'<strong>8</strong><span>'+t('Unity EditMode tests cover accurate drawings, interference, missing strokes and position offsets.','个 Unity EditMode 测试覆盖准确绘制、干扰、缺笔和位置偏移。')+'</span>'],
    [t('Gameplay Validation','玩法验证'),t('Implemented · Tested manually','已实现 · 手动验证'),t('I drew a weapon, equipped it and fired until it disappeared, checking ammo consumption throughout.','我手动走完绘画、装备、射击直至武器耗尽消失的流程，逐步检查弹药消耗。')],
    [t('Next Iteration','下一步迭代'),t('Planned','计划验证'),t('I’ll time drawing to equip, classify recognition failures and measure recovery time to tune thresholds and feedback.','计划记录从绘画到装备的耗时、识别失败类型和失败后的恢复时间，据此调整识别阈值和反馈。')]
  ].forEach(([name,status,body],i)=>list.insertAdjacentHTML('beforeend','<dt>0'+(i+1)+'　'+name+'<small>'+status+'</small></dt><dd>'+body+'</dd>'));
  checks.append(list);
  const motion=matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 761px)');
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      if(motion.matches)target.animate([{opacity:.55,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:460,easing:'ease-out'});
      observer.unobserve(target);
    }
  });
  queueMicrotask(()=>document.querySelectorAll('.ink-chapter>h2,#cl-title').forEach(h=>observer.observe(h)));
  study.querySelectorAll('figure').forEach(fig=>{
    fig.onpointermove=e=>{
      if(!motion.matches)return;
      const r=fig.getBoundingClientRect();
      fig.style.setProperty('--x',(e.clientX-r.left)+'px');
      fig.style.setProperty('--y',(e.clientY-r.top)+'px');
    };
  });
}
