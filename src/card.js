const SOURCE="https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap";
// The on-call pharmacies of the French public health insurance: free, without an account.
const DUTY="https://pharmacie-de-garde.ameli.fr";
const PARIS='Europe/Paris';
const HOUR=3600000;
// How long before a change it is "soon", and how many pharmacies are listed before the button that shows the others.
const SOON=HOUR/2;
const LISTED=5;
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
// A tile that acts: a link, out of Home Assistant unless it is a phone number, or a button.
const act=(url,name,label,more='')=>`<a class="tile act" href="${esc(url)}"${url.startsWith('tel:')?'':' target="_blank" rel="noopener noreferrer"'}${more}>${icon(ICONS[name])}<span>${esc(label)}</span></a>`;
const foot=(name,html)=>`<div class="foot">${icon(ICONS[name])}<span>${html}</span></div>`;
const minutes=text=>{const [h,m]=text.split(':').map(Number);return h*60+m};
class PharmacyCard extends Shell{
 static getStubConfig(h){
  return {entity:Object.keys(h?.states||{}).find(id=>h.states[id].attributes?.source===SOURCE&&!h.entities?.[id]?.hidden&&!h.entities?.[id]?.entity_category)||"sensor.pharmacies_france"};
 }
 connectedCallback(){
  super.connectedCallback();
  this.timer=window.setInterval(()=>{if(document.visibilityState==='visible')this.render()},60000);
 }
 disconnectedCallback(){super.disconnectedCallback();clearInterval(this.timer)}
 constructor(){
  super();
  this.filter='all';
  this.el.addEventListener('click',ev=>{
   const node=ev.target.closest('[data-action]');
   const {action,arg}=node?.dataset??{};
   if(action==='filter')this.filter=arg;
   else if(action==='more')this.all=!this.all;
   else if(action==='open')return this.openDetail(arg,ev.detail===0);
   else if(action==='favourite'){
    this.favourite=this.favourite===arg?'':arg;
    try{localStorage.setItem(this.storageKey,this.favourite)}catch{}
    for(const card of cards)if(card!==this&&card.storageKey===this.storageKey){card.favourite=this.favourite;card.render()}
   }else return;
   this.render();
  });
 }
 setConfig(cfg){
  this.storageKey='pharmacies-france:'+cfg.entity;
  try{this.favourite=localStorage.getItem(this.storageKey)}catch{}
  super.setConfig(cfg);
 }
 // How a pharmacy is now: ok (open), warn (it closes or opens soon), idle (closed, or nobody knows).
 level(r){
  const left=this.left(r);
  return r.status&&left!==null&&left<=SOON?'warn':r.status==='open'?'ok':'idle';
 }
 // The time before its next change, in milliseconds.
 left(r){
  const at=Date.parse(r.next_change);
  return Number.isFinite(at)&&at>Date.now()?at-Date.now():null;
 }
 // "Closes in 25 min", "Closes at 19:30", "Opens Mon 9:00".
 say(r,t){
  if(!r.status)return r.holiday?`${t.holiday} · ${t.holiday_hours}`:t.hours_unknown;
  const open=r.status==='open',verb=open?'closes':'opens',left=this.left(r);
  if(left===null)return open&&!r.next_change?t.always:open?t.open:t.closed;
  const fill=(key,time)=>t[key].replace('{time}',time);
  if(left<HOUR){
   const short=new Intl.RelativeTimeFormat(this.h.language,{style:'short'});
   return fill(verb,short.format(Math.max(1,Math.round(left/60000)),'minute').replace(/\.$/,''));
  }
  const at=new Date(r.next_change);
  const day=d=>d.toLocaleDateString('en-CA',{timeZone:PARIS});
  if(day(at)===day(new Date()))return fill(verb+'_at',this.time(at,{},PARIS));
  const week=left<6*24*HOUR;
  const date=new Intl.DateTimeFormat(this.h.language,{...(week?{weekday:'short'}:{day:'numeric',month:'short'}),timeZone:PARIS}).format(at);
  return fill(verb,`${date} ${this.time(at,{},PARIS)}`);
 }
 // A time in the language and the clock (12 or 24 h) of Home Assistant.
 time(date,options,timeZone){
  const f=this.h.locale?.time_format;
  const clock=f==='12'?{hour12:true}:f==='24'?{hourCycle:'h23'}:{};
  return new Intl.DateTimeFormat(this.h.language,{hour:'numeric',minute:'2-digit',...options,...clock,timeZone}).format(date);
 }
 // Minutes from midnight, as an hour of the clock.
 clock(m,options={}){return this.time(new Date(Date.UTC(2000,0,1,0,m)),options,'UTC')}
 span([from,to],t){
  return from==='00:00'&&to==='24:00'?t.always:`${this.clock(minutes(from))}–${this.clock(minutes(to))}`;
 }
 // The hours of today, or null when they are not known.
 today(r){
  const day=Array.isArray(r.week)?r.week[0]:null;
  return day&&!day.unsure?day.hours.map(span=>span.map(minutes)):null;
 }
 // The hours the bars go through, from 6 to 22 or further, and how far in them a minute of the day is, in percent.
 scale(rows){
  const all=rows.flatMap(r=>this.today(r)||[]);
  const from=60*Math.min(6,...all.map(([a])=>Math.floor(a/60)));
  const to=60*Math.max(22,...all.map(([,b])=>Math.ceil(b/60)));
  const [h,m]=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:PARIS}).format(new Date()).split(':').map(Number);
  return {from,to,now:h*60+m,place:x=>+((x-from)/(to-from)*100).toFixed(2)};
 }
 axis({from,to,now,place}){
  const inside=now>=from&&now<=to;
  const edge=m=>place(m)<6?'first':place(m)>94?'last':'';
  const mark=(m,cls,text)=>`<span class="${cls.trim()}" style="left:${place(m)}%">${esc(text)}</span>`;
  const marks=[];
  for(let m=from;m<=to;m+=240){
   const gap=inside?Math.abs(place(m)-place(now)):100;
   // Left out of a narrow card: those near the time it is, then those in the middle
   if(gap>15)marks.push(mark(m,`${edge(m)}${gap<30?' near':''}${edge(m)?'':' mid'}`,this.clock(m,{minute:undefined})));
  }
  if(inside)marks.push(mark(now,`now ${edge(now)}`,this.clock(now)));
  return `<div class="axis" aria-hidden="true">${marks.join('')}</div>`;
 }
 bar(r,{from,to,now,place}){
  const spans=this.today(r);
  if(!spans)return '<span class="line none"></span>';
  const drawn=spans.map(([a,b])=>`<b class="${r.status==='open'&&a<=now&&now<b?'on':''}" style="left:${place(a)}%;width:${+(place(b)-place(a)).toFixed(2)}%"></b>`).join('');
  return `<span class="line">${drawn}${now>=from&&now<=to?`<i style="left:${place(now)}%"></i>`:''}</span>`;
 }
 // The hours of the week, a line a day from today on.
 week(r,t){
  if(!Array.isArray(r.week))return r.hours?`<p>${esc(r.hours)}</p>`:'';
  const line=(d,i)=>{
   const options={weekday:'long',...(d.holiday?{day:'numeric',month:'short'}:{}),timeZone:'UTC'};
   const name=i?new Intl.DateTimeFormat(this.h.language,options).format(new Date(`${d.date}T12:00:00Z`)):t.today;
   const spans=d.unsure?[t.unknown]:d.hours.length?d.hours.map(span=>this.span(span,t)):[t.closed];
   const why=d.unsure?`${t.holiday} · ${t.holiday_hours}`:d.holiday?t.holiday:'';
   return `<div class="wd${i?'':' today'}${d.hours.length?'':' none'}" role="listitem"><span>${esc(name)}</span><span class="h">${spans.map(x=>`<span>${esc(x)}</span>`).join('')}</span>${why?`<span class="why">${esc(why)}</span>`:''}</div>`;
  };
  return `<div class="week" role="list" aria-label="${esc(t.week)}">${r.week.map(line).join('')}</div>`;
 }
 // "450 m", "1.2 km".
 far(r){
  const km=Number(r.km),near=km<1;
  return new Intl.NumberFormat(this.h.language,{style:'unit',unit:near?'meter':'kilometer',unitDisplay:'short',maximumFractionDigits:near?0:1}).format(near?km*1000:km);
 }
 row(r,t,scale){
  const star=this.favourite===r.id?`<span class="star">${icon(ICONS.star)}</span>`:'';
  return `<button class="tile row s-${this.level(r)}" data-action="open" data-arg="${esc(r.id)}" data-key="row-${esc(r.id)}" title="${esc(r.name)}"><span class="top"><span class="who">${icon(ICONS.mortar)}<span class="nm">${esc(r.name)}</span>${star}<span class="far">${esc(this.far(r))}</span></span><span class="say">${esc(this.say(r,t))}</span></span>${this.bar(r,scale)}</button>`;
 }
 // One pharmacy, in a popup at the top of the card.
 popup(r,t){
  const on=this.favourite===r.id,level=this.level(r);
  const acts=[Number.isFinite(r.lat)&&Number.isFinite(r.lon)?act(`https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lon}`,'route',t.route):'',
   /^https?:\/\//i.test(r.website)?act(r.website,'web',t.site):'',
   `<button class="tile act${on?' on':''}" data-action="favourite" data-arg="${esc(r.id)}" data-key="favourite" aria-pressed="${on}">${icon(ICONS[on?'star':'star_off'])}<span>${esc(t.favourite)}</span></button>`];
  const phone=r.phone&&/^[+\d ().-]+$/.test(r.phone)?act('tel:'+r.phone.replace(/[^+\d]/g,''),'phone',r.phone):'';
  const services=[r.wheelchair==='yes'?t.access:'',r.dispensing==='yes'?t.rx:''].filter(Boolean);
  return `<div class="backdrop"><div class="modal s-${level}" role="dialog" aria-modal="true" aria-labelledby="dlg">
  <div class="mhead"><span class="ci">${icon(ICONS.mortar)}</span><div><h3 id="dlg">${esc(r.name)}</h3><small>${esc([this.far(r),r.address].filter(Boolean).join(' · '))}</small></div><button class="close" data-key="close" title="${esc(t.close)}" aria-label="${esc(t.close)}">${icon(ICONS.close)}</button></div>
  <div class="state">${esc(this.say(r,t))}</div>${phone}<div class="acts">${acts.join('')}</div>${this.week(r,t)}${services.length?foot('check',esc(services.join(' · '))):''}</div></div>`;
 }
 // What the header tells: how many are open, and the nearest one.
 summary(entity,rows,t){
  const open=rows.filter(r=>r.status==='open');
  const top=open[0]||rows.find(r=>r.status)||rows[0];
  const lines=top?[top.name,this.say(top,t)]:[entity?.attributes?.friendly_name||t.unknown];
  if(open.length){
   if(open.every(r=>this.level(r)==='warn'))return {lines,pill:t.soon,level:'warn'};
   const n=Math.max(open.length,entity.attributes.open_count||0);
   const form=new Intl.PluralRules(this.h.language).select(n);
   return {lines,pill:(t['n_open_'+form]||t.n_open_other).replace('{n}',n.toLocaleString(this.h.language)),level:'ok'};
  }
  return {lines,pill:entity?.state==='closed'?t.all_closed:top?.holiday&&!top.status?t.holiday:t.unknown,level:'idle'};
 }
 render(){
  if(!this.h||!this.cfg)return;
  const t=words(this.h,this),entity=this.h.states[this.cfg.entity];
  const rows=[...(entity?.state==='unavailable'?[]:entity?.attributes?.locations||[])];
  rows.sort((a,b)=>Number(b.id===this.favourite)-Number(a.id===this.favourite));
  const kept={all:()=>true,open:r=>r.status==='open',accessible:r=>r.wheelchair==='yes'};
  const items=rows.filter(kept[this.filter]);
  const brief=this.mini&&!this.expanded;
  // Nothing to say while Home Assistant starts: its entities are not all there yet.
  const missing=!entity&&(this.h.config?.state||'RUNNING')==='RUNNING';
  const nearest=[...rows].sort((a,b)=>a.km-b.km);
  const now=missing?{lines:[this.cfg.entity],pill:t.missing,level:'alert'}:this.summary(entity,nearest,t);
  const some=rows.some(r=>r.status==='open');
  let scene=SCENE;
  if(some)scene=scene.replace('<svg ','<svg class="lit" ');
  else scene=scene.replaceAll('#1bbb84','#869d99').replaceAll('#b2ffce','#c3d4d0');
  const head=header(this.cfg,t,{title:this.cfg.title||t.title,...now},this.mini,this.expanded,scene);
  const chips=[['all',t.all],['open',t.filter_open],['accessible',t.access]].map(([key,label])=>`<button class="chip" data-action="filter" data-arg="${key}" data-key="filter-${key}" aria-pressed="${key===this.filter}">${esc(label)} · ${rows.filter(kept[key]).length}</button>`).join('');
  // On-call pharmacies: above the list when none is open, under it otherwise.
  const none=rows.length>0&&!some;
  const duty=act(DUTY,'web',t.duty,none?' data-hot':'');
  const shown=this.all?items:items.slice(0,LISTED);
  const scale=this.scale(shown);
  const more=items.length>LISTED?`<button class="chip more" data-action="more" data-key="more" aria-expanded="${!!this.all}">${icon(ICONS[this.all?'up':'down'])}${esc(this.all?t.less:`${t.more} · ${items.length-LISTED}`)}</button>`:'';
  const list=shown.length?this.axis(scale)+shown.map(r=>this.row(r,t,scale)).join('')+more:`<p>${esc(missing?`${t.missing}: ${this.cfg.entity}`:!entity||entity.state==='unavailable'?t.unknown:t.empty)}</p>`;
  const opened=brief?null:rows.find(r=>r.id===this.detail);
  if(!opened)this.detail=null;
  this.fill(head+(brief?'':`<section>${none?duty:''}${rows.length?`<div class="chips">${chips}</div>`:''}${list}${none?'':duty}
  ${foot('info',`${esc(t.note)} ${link(SOURCE,'MagOSM')} · ©&nbsp;OpenStreetMap`)}</section>`)+(opened?this.popup(opened,t):''),!!opened);
 }
}
class Mini extends PharmacyCard{mini=true}
register(PharmacyCard,Mini);
