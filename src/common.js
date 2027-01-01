const DEFAULTS={illustration:true,illustration_theme:"auto",zoom:true};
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
function header(cfg,t,title,subtitle,dark,mini,expanded,scene=SCENE){
 const plain=cfg.illustration===false||(mini&&!expanded);
 const button=mini&&cfg.zoom!==false?`<button class="expand" aria-expanded="${expanded}" aria-label="${esc(expanded?t.zoom_out:t.zoom_in)}">${expanded?"−":"＋"}</button>`:"";
 return `<header class="${plain?'plain':''}">${plain?'':scene}<i>✚</i><div><b title="${esc(title)}">${esc(title)}</b><small>${esc(subtitle)}</small></div>${button}</header>`;
}
class Shell extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>${CSS}</style><ha-card><article></article></ha-card>`;
  this.el=this.shadowRoot.querySelector('article');
  this.expanded=false;
  this.el.addEventListener("click",ev=>{
   if(ev.target.closest(".expand")){
    this.expanded=!this.expanded;
    this.render();
    this.el.querySelector('.expand')?.focus({preventScroll:true});
   }
  });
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
 getCardSize(){return this.mini&&!this.expanded?1:5}
 get dark(){return this.cfg.illustration_theme==='night'||(this.cfg.illustration_theme!=='day'&&this.h.themes?.darkMode)}
 fill(html){
  const cls=this.dark?'shell dark':'shell';
  if(this.el.className!==cls)this.el.className=cls;
  if(this.last===html)return;
  this.last=html;
  const scroll=this.el.scrollTop, offset=this.el.querySelector("section")?.scrollTop||0;
  const opened=new Set([...this.el.querySelectorAll("details[open]")].map(d=>d.dataset.key));
  this.el.innerHTML=html;
  for(const d of this.el.querySelectorAll("details"))if(opened.has(d.dataset.key))d.open=true;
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
