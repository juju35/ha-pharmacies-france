const SOURCE="https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap";
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
class PharmacyCard extends Shell{
 static getStubConfig(h){
  return {entity:Object.keys(h?.states||{}).find(id=>h.states[id].attributes?.source===SOURCE&&!h.entities?.[id]?.hidden&&!h.entities?.[id]?.entity_category)||"sensor.pharmacies_france"};
 }
 connectedCallback(){
  this.timer=window.setInterval(()=>{if(document.visibilityState==='visible')this.render()},60000);
 }
 disconnectedCallback(){clearInterval(this.timer)}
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
 row(r,t){
  const time=r.next_change?new Date(r.next_change):null;
  const closing=r.status==='open'&&time&&time-Date.now()>0&&time-Date.now()<=1800000;
  const state=closing?t.soon:t[r.status]||t.unknown;
  const formatted=time&&Number.isFinite(+time)?time.toLocaleString(this.h.language,{weekday:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'}):'';
  const address=[r.address,r.hours].filter(Boolean).map(esc).join('<br>');
  const map='https://www.openstreetmap.org/?mlat='+encodeURIComponent(r.lat)+'&mlon='+encodeURIComponent(r.lon);
  const links=[link(map,t.map)];
  if(r.phone&&/^[+\d ().-]+$/.test(r.phone))links.push(link('tel:'+r.phone.replace(/[^+\d]/g,''),r.phone));
  if(/^https?:\/\//i.test(r.website))links.push(link(r.website,t.site));
  const fav=this.favourite===r.id;
  const services=[r.wheelchair==='yes'?t.access:'',r.dispensing==='yes'?t.rx:''].filter(Boolean);
  return `<div class="tile"><div class="flex"><b>${esc(r.name)}</b><em class="${closing?'close':r.status==='open'?'':'unknown'}">${esc(state)}</em></div>
  <small>${esc(Number(r.km).toLocaleString(this.h.language))} km ${formatted?' · '+esc((r.status==='open'?t.until:t.reopens).replace('{time}',formatted)):''}</small>
  <details data-key="${esc(r.id)}" ${fav?'open':''}><summary>${esc(t.details)} ${fav?'★':''}</summary>${address}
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
  const next=top?.next_change?new Date(top.next_change):null;
  const until=top?.status==='open'&&next&&Number.isFinite(+next)?t.until.replace('{time}',next.toLocaleString(this.h.language,{weekday:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'})):'';
  const sub=brief&&top?[t[top.status]||t.unknown,until,top.km+' km'].filter(Boolean).join(' · '):entity?.attributes?.friendly_name||t.unknown;
  const title=this.cfg.title||(brief&&top?top.name:t.title);
  let scene=SCENE;
  if(!rows.some(r=>r.status==='open'))scene=scene.replaceAll('#1bbb84','#869d99').replaceAll('#b2ffce','#c3d4d0');
  const head=header(this.cfg,t,title,sub,this.dark,this.mini,this.expanded,scene);
  const select=['all','open','accessible'].map(k=>`<option value="${k}" ${k===this.filter?'selected':''}>${esc(k==='accessible'?t.access:t[k])}</option>`).join('');
  this.fill(head+(brief?'':`<section><div class="flex"><b>${esc(t.near)} · ${items.length}</b><select aria-label="${esc(t.near)}">${select}</select></div>
  ${items.map(r=>this.row(r,t)).join('')||`<p>${esc(!entity||entity.state==='unavailable'?t.unknown:t.empty)}</p>`}
  <p><small>${esc(t.note)}</small></p><small>${link(SOURCE,'MagOSM')} · © OpenStreetMap</small></section>`));
 }
}
class Mini extends PharmacyCard{mini=true}
register(PharmacyCard,Mini);
