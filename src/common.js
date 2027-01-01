const DEFAULTS={illustration:true,animations:true,illustration_theme:"auto",zoom:true};
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const bundles=new Map([["en",EN]]);
const loading=new Map();
function words(hass,owner){
 const lang=(hass?.language||"en").split("-")[0];
 const key=hass?.language==="sr-Latn"?"sr-Latn":lang;
 if(bundles.has(key))return bundles.get(key);
 if(!/^(bg|cs|da|de|el|es|fr|hu|it|lv|nl|pl|pt|ro|ru|sk|sl|sr|sr-Latn|sv|uk)$/.test(key))return EN;
 if(!loading.has(key))loading.set(key,fetch(`/pharmacies_france/${key}.json?v=${VERSION}`).then(r=>r.ok?r.json():EN).catch(()=>EN).then(t=>bundles.set(key,t)));
 if(owner.pending!==key){
   owner.pending=key;
   loading.get(key).then(()=>{owner.pending=null;owner.render()});
 }
 return EN;
}
// Material Design Icons: medical-bag, arrow-expand and arrow-collapse.
const ICONS={
 pharmacy:"M10,3L8,5V7H5C3.85,7 3.12,8 3,9L2,19C1.88,20 2.54,21 4,21H20C21.46,21 22.12,20 22,19L21,9C20.88,8 20.06,7 19,7H16V5L14,3H10M10,5H14V7H10V5M11,10H13V13H16V15H13V18H11V15H8V13H11V10Z",
 expand:"M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
 collapse:"M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z"
};
const icon=path=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
// The illustrated header, the same on both cards, folded or not: { title, lines, pill, level } say what it shows.
function header(cfg,t,info,mini,expanded,scene=SCENE){
 const plain=cfg.illustration===false;
 const label=esc(expanded?t.zoom_out:t.zoom_in);
 const button=mini&&cfg.zoom!==false?`<button class="expand" aria-expanded="${expanded}" title="${label}" aria-label="${label}">${icon(expanded?ICONS.collapse:ICONS.expand)}</button>`:"";
 const title=`<div class="trow"><b title="${esc(info.title)}">${esc(info.title)}</b><span class="pill" title="${esc(info.pill)}"><span class="dot"></span><span class="txt">${esc(info.pill)}</span></span></div>`;
 const lines=info.lines.map(line=>`<span>${esc(line)}</span>`).join("");
 return `<header class="${plain?'plain ':''}${button?'tool ':''}s-${info.level}">${plain?'':`<div class="scene">${scene}</div><div class="strip"></div>`}
 <div class="head"><div class="badge">${icon(ICONS.pharmacy)}</div><div class="titles">${title}<small title="${esc(info.lines.join(" · "))}">${lines}</small></div></div>${button}</header>`;
}
// The pill sits beside the title when both fit whole, otherwise under the subtitle.
function fitPill(root){
 const titles=root.querySelector(".titles"),row=titles?.querySelector(".trow");
 if(!row?.getBoundingClientRect)return;
 titles.classList.remove("below");
 const name=row.querySelector("b"),pill=row.querySelector(".pill"),txt=pill.querySelector(".txt");
 if(name.scrollWidth>name.clientWidth||txt.scrollWidth>txt.clientWidth||row.scrollWidth>row.clientWidth)titles.classList.add("below");
}
// A header written again goes on moving from where it was: every loop counts from the same instant, that of the page.
const keepLoops=root=>{
 for (const run of root.getAnimations?.() ?? []) if (run.effect.getTiming().iterations === Infinity) run.startTime = 0;
};
class Shell extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>${CSS}</style><ha-card><article></article></ha-card>`;
  this.el=this.shadowRoot.querySelector('article');
  this.expanded=false;
  this.outside=ev=>{if(this.expanded&&!ev.composedPath().includes(this)){this.expanded=false;this.render()}};
  this.el.addEventListener("click",ev=>{
   if(ev.target.closest(".expand")){
    this.expanded=!this.expanded;
    this.render();
    this.el.querySelector('.expand')?.focus({preventScroll:true});
   }
  });
 }
 connectedCallback(){
  document.addEventListener("click",this.outside);
  if(typeof ResizeObserver==="function"){
   this.sizes??=new ResizeObserver(()=>fitPill(this.el));
   this.sizes.observe(this.el);
  }
 }
 disconnectedCallback(){
  document.removeEventListener("click",this.outside);
  this.sizes?.disconnect();
  if(this.expanded){this.expanded=false;this.render()}
 }
 static getConfigElement(){
  const editor=document.createElement("pharmacies-france-card-editor");editor.mini=this===Mini;return editor;
 }
 setConfig(config){
  this.cfg={...DEFAULTS,...config};
  this.render();
 }
 set hass(h){this.h=h;this.render()}
 get hass(){return this.h}
 getCardSize(){return this.mini&&!this.expanded?2:5}
 get dark(){return this.cfg.illustration_theme==='night'||(this.cfg.illustration_theme!=='day'&&this.h.themes?.darkMode)}
 fill(html){
  const cls=this.dark?'shell dark':'shell';
  if(this.el.className!==cls)this.el.className=cls;
  if(this.last===html)return;
  this.last=html;
  const scroll=this.el.scrollTop, offset=this.el.querySelector("section")?.scrollTop||0;
  const opened=new Set([...this.el.querySelectorAll("details[open]")].map(d=>d.dataset.key));
  this.el.innerHTML=html;
  keepLoops(this.shadowRoot);
  for(const d of this.el.querySelectorAll("details"))if(opened.has(d.dataset.key))d.open=true;
  fitPill(this.el);
  this.el.scrollTop=scroll;if(offset&&this.el.querySelector("section"))this.el.querySelector("section").scrollTop=offset;
 }
}
function register(Full,Small){
 for(const [key,cls] of [['pharmacies-france-card-editor',Editor],['pharmacies-france-card',Full],['pharmacies-france-mini-card',Small]]){
  if(customElements.get(key))continue;
  pickerDefine(key,cls);
  if(cls!==Editor)(window.customCards??=[]).push({type:key,name:cls===Small?'Pharmacies France Mini':'Pharmacies France',preview:true,version:VERSION,documentationURL:'https://github.com/juju35/ha-pharmacies-france'});
 }
}
