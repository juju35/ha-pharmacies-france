const SOURCE="https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap";
// The on-call pharmacies of the French public health insurance: free, without an account.
const DUTY="https://pharmacie-de-garde.ameli.fr";
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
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
  this.el.addEventListener('change',ev=>{this.filter=ev.target.value;this.render()});
  this.el.addEventListener('click',ev=>{
   const key=ev.target.closest('[data-favourite]')?.dataset.favourite;
   if(!key)return;
   this.favourite=this.favourite===key?'':key;
   try{localStorage.setItem(this.storageKey,this.favourite)}catch{}
   this.render();
  });
 }
 setConfig(cfg){
  this.storageKey='pharmacies-france:'+cfg.entity;
  try{this.favourite=localStorage.getItem(this.storageKey)}catch{}
  super.setConfig(cfg);
 }
 // What a pharmacy says of its hours: its state, and its next change with the day when that is not today.
 hours(r,t){
  const time=r.next_change?new Date(r.next_change):null;
  const closing=r.status==='open'&&time&&time-Date.now()>0&&time-Date.now()<=1800000;
  const state=closing?t.soon:t[r.status]||t.unknown;
  let when='';
  if(time&&Number.isFinite(+time)){
   const day=d=>d.toLocaleDateString('en-CA',{timeZone:'Europe/Paris'});
   const weekday=day(time)===day(new Date())?{}:{weekday:'short'};
   const formatted=this.time(time,weekday,'Europe/Paris');
   when=(r.status==='open'?t.until:t.reopens).replace('{time}',formatted);
  }
  if(r.holiday&&!r.status)return {state:t.holiday,when:t.holiday_hours,level:'idle'};
  return {closing,state,when,level:closing?'warn':r.status==='open'?'ok':'idle'};
 }
 // A time in the language and the clock (12 or 24 h) of Home Assistant.
 time(date,options,timeZone){
  const f=this.h.locale?.time_format;
  const clock=f==='12'?{hour12:true}:f==='24'?{hourCycle:'h23'}:{};
  return new Intl.DateTimeFormat(this.h.language,{...options,...clock,hour:'numeric',minute:'2-digit',timeZone}).format(date);
 }
 span([from,to],t){
  if(from==='00:00'&&to==='24:00')return t.always;
  const clock=text=>{const [h,m]=text.split(':').map(Number);return this.time(new Date(Date.UTC(2000,0,1,h,m)),{},'UTC')};
  return `${clock(from)}–${clock(to)}`;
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
 km(r){return `${Number(r.km).toLocaleString(this.h.language)} km`}
 row(r,t){
  const {closing,state,when}=this.hours(r,t);
  const map='https://www.openstreetmap.org/?mlat='+encodeURIComponent(r.lat)+'&mlon='+encodeURIComponent(r.lon);
  const links=[link(map,t.map)];
  if(r.phone&&/^[+\d ().-]+$/.test(r.phone))links.push(link('tel:'+r.phone.replace(/[^+\d]/g,''),r.phone));
  if(/^https?:\/\//i.test(r.website))links.push(link(r.website,t.site));
  const fav=this.favourite===r.id;
  const services=[r.wheelchair==='yes'?t.access:'',r.dispensing==='yes'?t.rx:''].filter(Boolean);
  return `<div class="tile"><div class="flex"><b>${esc(r.name)}</b><em class="${closing?'close':r.status==='open'?'':'unknown'}">${esc(state)}</em></div>
  <small>${esc([this.km(r),when].filter(Boolean).join(' · '))}</small>
  <details data-key="${esc(r.id)}" ${fav?'open':''}><summary>${esc(t.details)} ${fav?'★':''}</summary>${r.address?`<p>${esc(r.address)}</p>`:''}${this.week(r,t)}
  <div class="service">${esc(services.join(' · '))}</div><div class="tags">${links.join(' · ')}</div>
  <button data-favourite="${esc(r.id)}" aria-pressed="${fav}">${fav?'★':'☆'} ${esc(t.favourite)}</button></details></div>`;
 }
 render(){
  if(!this.h||!this.cfg)return;
  const t=words(this.h,this),entity=this.h.states[this.cfg.entity];
  const rows=entity?.state==='unavailable'?[]:entity?.attributes?.locations||[];
  const items=rows.filter(r=>this.filter==='all'||(this.filter==='accessible'?r.wheelchair==='yes':r.status==='open'));
  items.sort((a,b)=>Number(b.id===this.favourite)-Number(a.id===this.favourite));
  const top=items.find(r=>r.status==='open')||items[0];
  const brief=this.mini&&!this.expanded;
  // Nothing to say while Home Assistant starts: its entities are not all there yet.
  const missing=!entity&&(this.h.config?.state||'RUNNING')==='RUNNING';
  const now=missing?{state:t.missing,when:'',level:'alert'}:top?this.hours(top,t):{state:t.unknown,when:'',level:'idle'};
  const info={
   title:this.cfg.title||t.title,
   lines:missing?[this.cfg.entity]:brief&&top?[top.name,this.km(top)]:[entity?.attributes?.friendly_name||t.unknown],
   pill:brief&&now.when?(top.status==='closed'?now.when:`${now.state} · ${now.when}`):now.state,
   level:now.level
  };
  let scene=SCENE;
  if(rows.some(r=>r.status==='open'))scene=scene.replace('<svg ','<svg class="lit" ');
  else scene=scene.replaceAll('#1bbb84','#869d99').replaceAll('#b2ffce','#c3d4d0');
  const head=header(this.cfg,t,info,this.mini,this.expanded,scene);
  const select=['all','open','accessible'].map(k=>`<option value="${k}" ${k===this.filter?'selected':''}>${esc(k==='accessible'?t.access:t[k])}</option>`).join('');
  // On-call pharmacies: above the list when none is open, under it otherwise.
  const none=rows.length>0&&!rows.some(r=>r.status==='open');
  const duty=`${link(DUTY,t.duty)} (ameli.fr)`;
  this.fill(head+(brief?'':`<section><div class="flex"><b>${esc(t.near)} · ${items.length}</b><select aria-label="${esc(t.near)}">${select}</select></div>
  ${none?`<p><small>${duty}</small></p>`:''}
  ${items.map(r=>this.row(r,t)).join('')||`<p>${esc(missing?`${t.missing}: ${this.cfg.entity}`:!entity||entity.state==='unavailable'?t.unknown:t.empty)}</p>`}
  <p><small>${esc(t.note)}${none?'':`<br>${duty}`}</small></p><small>${link(SOURCE,'MagOSM')} · © OpenStreetMap</small></section>`));
 }
}
class Mini extends PharmacyCard{mini=true}
register(PharmacyCard,Mini);
