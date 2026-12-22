function mountCreationLoop(el,t){
const ink=[
[t('Choose','选择武器'),t('Which weapon fits this fight?','我现在该创造什么武器？'),t('Check the distance to the enemy and your remaining ink before choosing a pattern.','观察敌人的距离和剩余墨水，再选择武器图案。')],
[t('Draw','绘制图案'),t('Draw quickly or take time for a steadier weapon?','抢时间画完，还是多花点时间画得更稳？'),t('Every moment spent drawing is a moment away from aiming. A rushed sketch can leave you with an unstable weapon.','多花一秒绘画，就少一秒瞄准的时间。仓促落笔，生成的武器又可能不稳定。')],
[t('Create','生成武器'),t('Can I rely on what I drew?','这把枪值得信赖吗？'),t('The pattern determines the weapon. Ink pays for it. Drawing quality affects its reliability.','图案决定武器类型，墨水支付生成成本，绘画质量影响武器的稳定性。')],
[t('Fight','投入战斗'),t('Do I push or hold cover?','现在压上去，还是留在掩体后？'),t('Aim and positioning still matter. An unstable weapon makes a prolonged exchange riskier.','瞄准和站位依然重要。武器不够稳定时，持续交火的风险也会更高。')],
[t('Deplete','武器消耗'),t('Can I finish this fight with what’s left?','剩下的弹药够打完这场战斗吗？'),t('Weapons are temporary. As ammunition and durability run low, look for a safe moment to draw again.','武器是临时的。弹药和耐久即将耗尽时，你需要提前寻找安全的绘画时机。')],
[t('Recover Ink','恢复墨水'),t('Draw again now or save the ink?','现在就画下一把武器，还是留着墨水？'),t('The ink you recover determines what you can draw next. Read the battlefield again before spending it.','恢复的墨水决定了下一轮能画什么。重新判断战场局势，再决定要创造什么。')]
];
const basic=[
[t('Aim','瞄准'),t('Which target comes first?','先打哪个目标？'),t('Choose a target and line up the shot.','判断威胁，选择目标并调整准星。')],
[t('Fire','射击'),t('Burst or single shot?','连射还是点射？'),t('Control your shots and move between cover.','控制射击节奏，在掩体之间移动。')],
[t('Check ammo','检查弹药'),t('How many shots are left?','弹匣里还剩几发？'),t('Check your magazine before the next exchange.','在下一次交火前确认剩余弹药。')],
[t('Reload','换弹'),t('Is it safe to reload?','现在换弹安全吗？'),t('Find cover, reload the same weapon and return to aiming.','找到掩体，给手里的武器换弹，重新瞄准。')]
];
el.innerHTML=`<h2 id="cl-title"><span>01</span>${t('Core Loop','核心循环')}</h2>
<p class="case-intro">${t('Reloading keeps the same gun in play. In SuperInk, an empty weapon disappears. Every replacement is a chance to change tactics, if you have the ink and time to draw it.','换弹能让同一把枪继续作战。在 SuperInk 里，武器耗尽就会消失。只要有足够的墨水和绘画时间，每次换枪都是改变战术的机会。')}</p>
<div class="cl-panel">
<div class="cl-bar"><div role="group" aria-label="${t('Compare combat loops','对比战斗循环')}"><button type="button">${t('Basic FPS','基础 FPS')}</button><button type="button">SuperInk</button></div><span>${t('Select a step to explore the decision','点选任意环节，查看玩家决策')}</span></div>
<div class="cl-map"><svg class="cl-track" aria-hidden="true"></svg>
<div class="cl-art" aria-hidden="true">
<svg viewBox="0 0 280 140" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
<g opacity=".36" stroke-width=".8"><path d="M12 34H268M12 69H268M12 111H268M57 14V128M222 14V128" stroke-dasharray="3 5"/><circle cx="140" cy="70" r="61"/><path d="M132 9h16M132 131h16M79 63v14M201 63v14"/></g>
<g class="cl-gun" transform="rotate(-8 140 70)">
<path d="M45 33h13v-6h12l5 6h135l5-6h9v6h12v25h-14l-4 9h-69l-8 19h-37l-6 29H53l17-49-14-4H42z" fill="currentColor" fill-opacity=".08"/>
<path d="M44 57h180M109 67h31l-6 13h-28zM117 67q-3 7 5 10M64 108l12-38h24l-10 38zM52 51l8-12m1 12 8-12m1 12 8-12m1 12 8-12m11 3h93m7-2h29v9h-29zM57 100l34-23m-24 27 27-18m-20 21 16-11"/>
<path class="cl-sketch" d="M20 28l40 5 168-2 10 4-3 25-13-1-4 8-108-2-12 50-50 3 24-54-36-2 6-29 41-1" stroke-width="2.7" stroke-linecap="round"/></g>
<g class="cl-aim"><circle cx="140" cy="70" r="36"/><path d="M88 70h35m34 0h35M140 18v35m0 34v35"/><circle cx="140" cy="70" r="3" fill="currentColor"/></g>
</svg></div><div class="cl-nodes"></div></div>
<div class="cl-detail" aria-live="polite" aria-atomic="true"><span></span><div><strong></strong><p></p></div></div></div>`;
const $=s=>el.querySelector(s),map=$('.cl-map'),track=$('.cl-track'),nodes=$('.cl-nodes'),tabs=[...el.querySelectorAll('.cl-bar button')];
const legend=document.createElement('div');
legend.className='cl-key';
const colors=['#dbe7ed','#7af1d2','#e5ba82'];
[t('Combat','战斗'),t('Creation','创造'),t('Resources & risk','资源与风险')].forEach((label,i)=>{
 const item=document.createElement('span');
 item.style.color=colors[i];item.textContent=label;legend.append(item);
});
$('.cl-bar').after(legend);
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const angles=[-150,-90,-30,30,90,150];
let data,selected=1;
function light(i){
 [...track.querySelectorAll('.arc')].forEach((g,j)=>g.classList.toggle('lit',i===j));
}
function select(i){
 selected=i;
 const [label,question,answer]=data[i];
 [...nodes.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('.cl-detail span').style.color=nodes.children[i].style.getPropertyValue('--tone');
 $('.cl-detail span').textContent='0'+(i+1)+' / '+label;
 $('.cl-detail strong').textContent=question;
 $('.cl-detail p').textContent=answer;
 light(i);
}
function layout(){
 const w=map.clientWidth,h=map.clientHeight;
 if(!w||!h)return;
 const rx=w*(w<590 ? .37 : .39),ry=h*.39;
 const point=a=>[w/2+rx*Math.cos(a*Math.PI/180),h/2+ry*Math.sin(a*Math.PI/180)];
 const slots=data===ink?angles:[-90,30,90,150];
 const route=['M'+point(slots[0])];
 track.innerHTML=slots.map((a,i)=>{
   const b=nodes.children[i], [x,y]=point(a);
   b.style.left=x+'px';b.style.top=y+'px';
   const end=slots[i+1]??slots[0]+360,mid=(a+end)/2;
   const arc=' A'+rx+' '+ry+' 0 0 1 '+point(end);
   route.push(arc);
   const [u,v]=point(mid),r=mid*Math.PI/180;
   const angle=Math.atan2(ry*Math.cos(r),-rx*Math.sin(r))*180/Math.PI;
   return '<g class="arc" color="'+b.style.getPropertyValue('--tone')+'"><path fill="none" stroke="currentColor" d="M'+x+' '+y+arc+'"/><path fill="currentColor" transform="translate('+u+' '+v+') rotate('+angle+')" d="M-6 -5L6 0L-6 5Z"/></g>';
 }).join('');
 if(!reduced.matches)track.insertAdjacentHTML('beforeend','<circle r="3.3"><animateMotion dur="9s" repeatCount="indefinite" path="'+route.join('')+'"/></circle>');
 light(selected);
}
function show(list){
 if(data===list)return;
 const previous=[...nodes.children],old=data;
 data=list;
 $('.cl-panel').classList.toggle('cl-basic',list===basic);
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(list===[basic,ink][i])));

 const origins=list===ink?[3,0,0,1,2,3]:[1,3,4,5];
 const before=previous.map(b=>[b.offsetLeft,b.offsetTop]);
 nodes.replaceChildren(...list.map(([label],i)=>{
   const b=document.createElement('button');b.type='button';b.innerHTML='<small>0'+(i+1)+'</small>'+label;
   b.style.setProperty('--tone',colors[(list===ink?[1,1,1,0,2,2]:[0,0,2,0])[i]]);
   b.onclick=()=>select(i);
   b.onpointerenter=b.onfocus=()=>light(i);
   b.onpointerleave=b.onblur=()=>light(selected);
   return b;
 }));
 layout();select(list===ink?1:3);
 if(old&&!reduced.matches){
   [...nodes.children].forEach((b,i)=>{
     const [x,y]=before[origins[i]];
     const dx=x-b.offsetLeft,dy=y-b.offsetTop;
     b.animate([{translate:map.clientWidth<590?'0 5px':dx+'px '+dy+'px',opacity:(dx||dy) ? .12 : .75},{translate:'0 0',opacity:1}],{duration:420,easing:'ease-out'});
   });
   track.animate([{opacity:.15},{opacity:1}],{duration:500});
 }
}
tabs[0].onclick=()=>show(basic);tabs[1].onclick=()=>show(ink);
show(ink);new ResizeObserver(layout).observe(map);reduced.addEventListener('change',layout);
}
