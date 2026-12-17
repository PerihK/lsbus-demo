'use strict';
const q=(s,el=document)=>el.querySelector(s),all=(s,el=document)=>Array.from(el.querySelectorAll(s));
const body=document.body, menu=q('#mobile'), toggle=q('#menu'),city=q('.city');
const catalog=JSON.parse(q('#catalog').textContent);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mark=(s,chosen)=>all(s).forEach(b=>b.setAttribute('aria-pressed',String(b===chosen)));
function flash(el){
  if(!reduced.matches && el.animate) el.animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:320});
}
function changeMenu(open){
  menu.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  body.classList.toggle('menu-open',open);
  city.open=false;
}
toggle.onclick=()=>changeMenu(menu.hidden);
menu.onclick=e=>{if(e.target.closest('a,button'))changeMenu(false)};
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(city.open){city.open=false;q('summary',city).focus()}
  if(!menu.hidden){changeMenu(false);toggle.focus()}
});
document.addEventListener('click',e=>{if(!city.contains(e.target))city.open=false});
city.addEventListener('toggle',()=>{if(city.open&&!menu.hidden){changeMenu(false);city.open=true}});
const hero=q('.hero'),contact=q('.location'),header=q('header');
function scrollState(){
  header.classList.toggle('solid',scrollY>35);
  body.classList.toggle('scrolled',!!hero&&hero.getBoundingClientRect().bottom<140);
  const pos=contact.getBoundingClientRect();
  body.classList.toggle('at-contact',pos.top<innerHeight-100&&pos.bottom>100);
}
addEventListener('scroll',scrollState,{passive:true});
addEventListener('resize',()=>{if(innerWidth>1020&&!menu.hidden)changeMenu(false);scrollState()});
scrollState();
const lines=all('.lines .line'),points=all('[data-point]');
function choose(i){
  lines.forEach((line,n)=>line.open=n===i);
  mark('[data-point]',points[i]);
  if(i>=0) flash(q('.more',lines[i]));
}
all('[data-system]').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.system);
  choose(i);
  lines[i].scrollIntoView({block:'center'});
});
lines.forEach((line,i)=>q('summary',line).onclick=e=>{
  e.preventDefault();choose(line.open?-1:i);
});
points.forEach((btn,i)=>btn.onclick=()=>{
  choose(i);
  const r=lines[i].getBoundingClientRect();
  if(r.bottom>innerHeight-75||r.top<90)lines[i].scrollIntoView({block:'center'});
});
all('[data-mode]').forEach(b=>b.onclick=()=>{
  mark('[data-mode]',b);
  all('[data-system]').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.system);
  choose(i);
  lines[i].scrollIntoView({block:'center'});
});
lines.forEach((line,i)=>q('summary span',line).textContent=catalog[i][b.dataset.mode==='unit'?1:2]);
  flash(q('.lines'));
});
const brandImg=q('.brand-grid img'),brandBtns=all('[data-brand]');
let activeBrand='',overrideBrand=false;
function brand(btn){
  if(!btn||btn.getAttribute('aria-pressed')==='true')return;
  mark('[data-brand]',btn);
  brandImg.src=new URL(btn.dataset.brand+'.jpg',brandImg.src).href;
  brandImg.alt='Автопарк LSBUS';
  flash(brandImg);
}
brandBtns.forEach(btn=>{
  btn.onclick=()=>{overrideBrand=true;brand(btn)};
  btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!overrideBrand)brand(btn)};
  btn.onfocus=()=>brand(btn);
});
if(brandImg&&!reduced.matches){
  const grid=q('.brand-grid');
  function track(){
    const rect=grid.getBoundingClientRect();
    if(rect.top>innerHeight||rect.bottom<0){overrideBrand=false;return}
    if(overrideBrand||grid.matches(':focus-within'))return;
    const labels=q('.brand-grid>div').getBoundingClientRect();
    const i=Math.floor((innerHeight*.52-labels.top)/labels.height*brandBtns.length);
    brand(brandBtns[Math.max(0,Math.min(i,brandBtns.length-1))]);
  }
  addEventListener('scroll',track,{passive:true});
}
const engine=q('#engine'),parts=[
 'Закрывает цилиндры сверху. В ней расположены клапаны впуска и выпуска.',
 'Передают усилие от сгорания топлива на коленчатый вал через шатуны.',
 'Объединяет цилиндры, каналы смазки и охлаждения в одном корпусе.',
 'Использует энергию выхлопных газов для подачи воздуха в двигатель под давлением.'
];
all('[data-engine]').forEach(btn=>btn.onclick=()=>{engine.showModal();engine.scrollTop=0});
all('[data-part]').forEach((btn,i)=>btn.onclick=()=>{
  mark('[data-part]',btn);q('h3',engine).textContent=btn.getAttribute('aria-label');q('p',engine).textContent=parts[i];flash(q('h3',engine));
  const img=q('.exploded img');
  img.style.transformOrigin=btn.style.getPropertyValue('--x')+' '+btn.style.getPropertyValue('--y');
  if(!reduced.matches&&img.animate)img.animate([{transform:'scale(1)'},{transform:'scale(1.038)'},{transform:'scale(1)'}],{duration:540});
});
all('[data-zoom]').forEach(btn=>btn.onclick=()=>{
  const large=q('#large'),img=q('img',btn);
  q('img',large).src=img.src;q('img',large).alt=img.alt;large.showModal();
});
all('[data-close]').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
all('dialog').forEach(dlg=>dlg.onclick=e=>{
  if(e.target!==dlg)return;
  const r=dlg.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
});
const dlg=q('#visit'),plan=q('#plan'),result=q('#result'),field=n=>plan.elements.namedItem(n);
let fleet=false;
const today=new Date();
field('date').min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
function update(){
  const job=field('job').selectedOptions[0].textContent;
  q('.recap').textContent=body.dataset.city+' · '+(fleet?'Автопарк':field('vehicle').value)+' · '+job;
  const checks=all('[name=check]:checked',plan).map(e=>e.value);
  if(checks.length)q('.recap').textContent+=' · '+checks.join(', ');
}
function setFleet(value){
  fleet=value;mark('[data-kind]',q(value?'[data-kind=fleet]':'[data-kind=one]'));
  q('[data-single]').hidden=value;q('[data-many]').hidden=!value;
  field('km').disabled=value;field('size').disabled=!value;
  field('vehicle').parentElement.hidden=value;
  field('vehicle').disabled=value;field('job').parentElement.classList.toggle('wide',value);
  field('model').placeholder=value?'Например, Yutong и Higer':'Например, Yutong ZK6128H';
  update();
}
all('[data-kind]').forEach(b=>b.onclick=()=>setFleet(b.dataset.kind==='fleet'));
const planner=q('.planner'),mileage=q('.ready input');
const vehicleChoices=all('[data-vehicle]');
const measures={single:'',many:''};
let forFleet=false;
vehicleChoices.forEach((b,index)=>b.onclick=()=>{
  mark('[data-vehicle]',b);
  const img=q('figure img',planner);
  img.src=new URL(b.dataset.vehicle+'.jpg',img.src).href;
  img.alt=b.dataset.label;
  q('figcaption span',planner).textContent=b.dataset.label;flash(img);
  measures[forFleet?'many':'single']=mileage.value;
  forFleet=index===3;
  mileage.value=measures[forFleet?'many':'single'];
  mileage.placeholder=forFleet?'Количество':'Если известен';
  mileage.min=forFleet?'1':'0';mileage.max=forFleet?'9999':'9999999';
  q('label span',planner).textContent=forFleet?'Машин в парке':'Пробег, км';
});
all('[data-job]').forEach((b,i)=>b.onclick=()=>{
  mark('[data-job]',b);
  q('.prep p').textContent=catalog[i][6];
  flash(q('.prep p'));
});
function edit(){plan.hidden=false;result.hidden=true;dlg.scrollTop=0;update()}
all('[data-book]').forEach(b=>b.onclick=()=>{
  let job=b.dataset.book;
  if(b.closest('.planner')){
    if(!mileage.reportValidity())return;
    field('job').value=q('[data-job][aria-pressed=true]').dataset.job;
    const type=q('[data-vehicle][aria-pressed=true]');
    setFleet(forFleet);
    if(!forFleet){
      if(field('vehicle').value!==type.textContent&&field('model').value===activeBrand)field('model').value='';
      field('vehicle').value=type.textContent;
    }
    field(forFleet?'size':'km').value=mileage.value;
    job=forFleet?'fleet':field('job').value;
  }
  const selected=q('.line[open] [data-book]');
  if(job&&job!=='fleet')field('job').value=job;
  else if(!job&&b.closest('.dock')&&selected&&q('#systems').getBoundingClientRect().top<innerHeight/2&&q('#systems').getBoundingClientRect().bottom>innerHeight/2)field('job').value=selected.dataset.book;
  setFleet(job==='fleet'||(!job&&fleet));
  if(b.closest('.brands')){
    setFleet(false);
    const name=q('[data-brand][aria-pressed=true]').textContent;
    if(!field('model').value||field('model').value===activeBrand){
      activeBrand=name;field('model').value=name;
      field('vehicle').selectedIndex=['Iveco','Mercedes-Benz'].includes(name)?1:0;
    }
  }
  edit();dlg.showModal();dlg.scrollTop=0;
});
plan.oninput=update;
plan.onsubmit=e=>{
  e.preventDefault();
  const values=new FormData(plan);
  const rows=['LS Service · '+body.dataset.address,(fleet?'Автопарк':field('vehicle').value)+' · '+field('job').selectedOptions[0].textContent];
  for(const [key,label] of Object.entries({model:'Техника',size:'Машин',km:'Пробег, км',date:'Желаемая дата',note:'Комментарий'})){
    let value=String(values.get(key)||'').trim();
    if(value)rows.push(label+' — '+(key==='date'?value.split('-').reverse().join('.'):value));
  }
  const checks=values.getAll('check');
  if(checks.length)rows.push('Проверить — '+checks.join(', '));
  q('pre',result).textContent=rows.join('\n');
  q('#copy').textContent='Скопировать текст';
  result.hidden=false;plan.hidden=true;dlg.scrollTop=0;q('#copy').focus();
};
q('#copy').onclick=async e=>{
  const btn=e.currentTarget,pre=q('pre',result);
  try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='Текст скопирован'}
  catch{const range=document.createRange();range.selectNodeContents(pre);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);btn.textContent='Выделено для копирования'}
};
q('#edit').onclick=()=>{edit();field('job').focus()};
