const SOURCE="https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap";
// The national on-call service: a paid number, and a free website.
const DUTY={phone:"3237",price:0.35,url:"https://www.3237.fr"};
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
   const formatted=time.toLocaleString(this.h.language,{...weekday,hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'});
   when=(r.status==='open'?t.until:t.reopens).replace('{time}',formatted);
  }
  if(r.holiday&&!r.status)return {state:t.holiday,when:t.holiday_hours,level:'idle'};
  return {closing,state,when,level:closing?'warn':r.status==='open'?'ok':'idle'};
 }
 km(r){return `${Number(r.km).toLocaleString(this.h.language)} km`}
 row(r,t){
  const {closing,state,when}=this.hours(r,t);
  const address=[r.address,r.hours].filter(Boolean).map(esc).join('<br>');
  const map='https://www.openstreetmap.org/?mlat='+encodeURIComponent(r.lat)+'&mlon='+encodeURIComponent(r.lon);
  const links=[link(map,t.map)];
  if(r.phone&&/^[+\d ().-]+$/.test(r.phone))links.push(link('tel:'+r.phone.replace(/[^+\d]/g,''),r.phone));
  if(/^https?:\/\//i.test(r.website))links.push(link(r.website,t.site));
  const fav=this.favourite===r.id;
  const services=[r.wheelchair==='yes'?t.access:'',r.dispensing==='yes'?t.rx:''].filter(Boolean);
  return `<div class="tile"><div class="flex"><b>${esc(r.name)}</b><em class="${closing?'close':r.status==='open'?'':'unknown'}">${esc(state)}</em></div>
  <small>${esc([this.km(r),when].filter(Boolean).join(' · '))}</small>
  <details data-key="${esc(r.id)}" ${fav?'open':''}><summary>${esc(t.details)} ${fav?'★':''}</summary>${address}
  <div class="service">${esc(services.join(' · '))}</div><div class="tags">${links.join(' · ')}</div>
  <button data-favourite="${esc(r.id)}" aria-pressed="${fav}">${fav?'★':'☆'} ${esc(t.favourite)}</button></details></div>`;
 }
 duty(t){
  const price=DUTY.price.toLocaleString(this.h.language,{style:'currency',currency:'EUR'});
  return `<div class="tile duty"><b>${esc(t.duty)}</b><div class="tags">${link('tel:'+DUTY.phone,DUTY.phone)} (${esc(price)}/min) · ${link(DUTY.url,'3237.fr')}</div></div>`;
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
  const none=rows.length>0&&!rows.some(r=>r.status==='open');
  const info={
   title:this.cfg.title||t.title,
   lines:missing?[this.cfg.entity]:brief&&top?[top.name,this.km(top),none?`${t.duty_short}: ${DUTY.phone}`:''].filter(Boolean):[entity?.attributes?.friendly_name||t.unknown],
   pill:brief&&now.when?(top.status==='closed'?now.when:`${now.state} · ${now.when}`):now.state,
   level:now.level
  };
  let scene=SCENE;
  if(none||!rows.length)scene=scene.replaceAll('#1bbb84','#869d99').replaceAll('#b2ffce','#c3d4d0');
  const head=header(this.cfg,t,info,this.mini,this.expanded,scene);
  const select=['all','open','accessible'].map(k=>`<option value="${k}" ${k===this.filter?'selected':''}>${esc(k==='accessible'?t.access:t[k])}</option>`).join('');
  this.fill(head+(brief?'':`<section><div class="flex"><b>${esc(t.near)} · ${items.length}</b><select aria-label="${esc(t.near)}">${select}</select></div>
  ${none?this.duty(t):''}
  ${items.map(r=>this.row(r,t)).join('')||`<p>${esc(missing?`${t.missing}: ${this.cfg.entity}`:!entity||entity.state==='unavailable'?t.unknown:t.empty)}</p>`}
  <p><small>${esc(t.note)}</small></p><small>${link(SOURCE,'MagOSM')} · © OpenStreetMap</small></section>`));
 }
}
class Mini extends PharmacyCard{mini=true}
register(PharmacyCard,Mini);
