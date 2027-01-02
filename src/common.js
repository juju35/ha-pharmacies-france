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
// Material Design Icons: medical-bag, arrow-expand, arrow-collapse, then the ones of the list and of the popup.
const ICONS={
 pharmacy:"M10,3L8,5V7H5C3.85,7 3.12,8 3,9L2,19C1.88,20 2.54,21 4,21H20C21.46,21 22.12,20 22,19L21,9C20.88,8 20.06,7 19,7H16V5L14,3H10M10,5H14V7H10V5M11,10H13V13H16V15H13V18H11V15H8V13H11V10Z",
 expand:"M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
 collapse:"M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
 mortar:"M16,14H13V17H11V14H8V12H11V9H13V12H16M21,5H18.35L19.5,1.85L17.15,1L15.69,5H3V7L5,13L3,19V21H21V19L19,13L21,7V5Z",
 route:"M14,14.5V12H10V15H8V11A1,1 0 0,1 9,10H14V7.5L17.5,11M21.71,11.29L12.71,2.29H12.7C12.31,1.9 11.68,1.9 11.29,2.29L2.29,11.29C1.9,11.68 1.9,12.32 2.29,12.71L11.29,21.71C11.68,22.09 12.31,22.1 12.71,21.71L21.71,12.71C22.1,12.32 22.1,11.68 21.71,11.29Z",
 web:"M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",
 phone:"M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z",
 star:"M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z",
 star_off:"M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z",
 close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
 check:"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
 info:"M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
 down:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
 up:"M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z"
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
// Under the toolbar of Home Assistant.
const SCREEN_TOP=66;
// The cards on the page: those of the same search share their favourite.
const cards=new Set();
// The element just clicked stays under the pointer when a card above it folds: what scrolls the card is moved by as much.
// Safari has no scroll anchoring, and Chromium's own correction is off for the time of the fold, or both would add up.
const keepInPlace=(card,target,draw)=> {
  const at = target?.getBoundingClientRect?.().top;
  let scroller = card;
  while (scroller && !(scroller.scrollHeight > scroller.clientHeight && /auto|scroll/.test(getComputedStyle(scroller).overflowY)))
    scroller = scroller.assignedSlot || scroller.parentElement || scroller.getRootNode().host;
  scroller ||= document.scrollingElement;
  if (at === undefined || !scroller) return draw();
  const { overflowAnchor } = scroller.style;
  scroller.style.overflowAnchor = "none";
  draw();
  if (target.isConnected) scroller.scrollTop += target.getBoundingClientRect().top - at;
  requestAnimationFrame(() => {
    scroller.style.overflowAnchor = overflowAnchor;
  });
};
class Shell extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>${CSS}</style><ha-card><article></article></ha-card>`;
  this.el=this.shadowRoot.querySelector('article');
  this.expanded=false;
  // A click elsewhere on the page closes the popup, and only that; without a popup it folds the mini card back.
  this.elsewhere=watchOutside(this,ev=>{
   if(!this.detail&&!this.expanded)return;
   keepInPlace(this,ev.composedPath()[0],()=>this.detail?this.closeDetail():this.fold());
  });
  this.escape=ev=>{
   if(ev.key!=='Escape'||!this.detail)return;
   ev.stopPropagation();
   this.closeDetail(true);
  };
  this.el.addEventListener("click",ev=>{
   if(ev.target.closest('.close')||ev.target.matches?.('.backdrop'))this.closeDetail(true);
   else if(ev.target.closest(".expand")){
    if(this.expanded)this.fold();
    else{this.expanded=true;this.render()}
    this.el.querySelector('.expand')?.focus({preventScroll:true});
   }
  });
 }
 connectedCallback(){
  cards.add(this);
  this.elsewhere.on();
  if(typeof ResizeObserver==="function"){
   this.sizes??=new ResizeObserver(()=>this.hold(()=>fitPill(this.el)));
   this.sizes.observe(this.el);
  }
  // The time went on while it was away
  this.render();
 }
 disconnectedCallback(){
  cards.delete(this);
  this.elsewhere.off();
  this.sizes?.disconnect();
  window.removeEventListener('keydown',this.escape);
  if(this.expanded||this.detail||this.all)this.fold();
 }
 fold(){
  this.expanded=false;this.detail=null;this.all=false;
  this.render();
 }
 // From the keyboard, the focus goes to the close button, then back to what opened the popup.
 openDetail(id,keyboard){
  this.detail=id;
  window.addEventListener('keydown',this.escape);
  this.render();
  this.placePopup();
  if(keyboard)this.el.querySelector('.close')?.focus({preventScroll:true});
 }
 // At the top of the card, or of what the screen shows of it: a long list can be opened far below its top. Opened
 // near its end, the card grows by what the popup needs. Properties of the host, out of what is drawn again.
 placePopup(){
  const modal=this.el.querySelector('.modal');
  if(!modal||!this.isConnected)return;
  this.style.removeProperty('--pop-top');
  this.style.removeProperty('--pop-min');
  const top=Math.round(SCREEN_TOP-this.getBoundingClientRect().top);
  if(top<=10)return;
  this.style.setProperty('--pop-min',`${top+modal.offsetHeight+20}px`);
  this.style.setProperty('--pop-top',`${top}px`);
 }
 closeDetail(refocus){
  const key=`row-${this.detail}`;
  this.detail=null;
  window.removeEventListener('keydown',this.escape);
  this.render();
  if(refocus)this.focusOn(key);
 }
 focusOn(key){[...this.el.querySelectorAll('[data-key]')].find(x=>x.dataset.key===key)?.focus({preventScroll:true})}
 static getConfigElement(){
  const editor=document.createElement("pharmacies-france-card-editor");editor.mini=this===Mini;return editor;
 }
 setConfig(config){
  this.cfg={...DEFAULTS,...config};
  this.seen=null;
  this.render();
 }
 // Home Assistant gives its state at each change in the house: drawn again only for what the card shows, and the minute.
 set hass(h){
  this.h=h;
  if(!this.cfg)return;
  const seen=[h.states[this.cfg.entity],h.language,h.locale,h.themes?.darkMode,h.config?.state,Math.floor(Date.now()/60000)];
  if(this.seen?.every((x,i)=>x===seen[i]))return;
  this.seen=seen;
  this.render();
 }
 get hass(){return this.h}
 getCardSize(){return this.mini&&!this.expanded?2:8}
 get dark(){return this.cfg.illustration_theme==='night'||(this.cfg.illustration_theme!=='day'&&this.h.themes?.darkMode)}
 fill(html,popup=false){
  const cls=`shell${this.dark?' dark':''}${popup?' pop':''}`;
  if(this.el.className!==cls)this.el.className=cls;
  if(this.last===html)return;
  this.last=html;
  this.hold(()=>{
   this.draw(html);
   fitPill(this.el);
  });
 }
 draw(html){morph(this.el,html)}
 // The card keeps its height while it is drawn: the pill leaves its line for a moment to be measured, and a page scrolled
 // to its end would move up each time.
 hold(change){
  if(this.isConnected)this.style.minHeight=`${this.getBoundingClientRect().height}px`;
  change();
  if(this.isConnected)this.style.minHeight='';
 }
}
function register(Full,Small){
 for(const [key,cls] of [['pharmacies-france-card-editor',Editor],['pharmacies-france-card',Full],['pharmacies-france-mini-card',Small]]){
  if(customElements.get(key))continue;
  pickerDefine(key,cls);
  if(cls!==Editor)(window.customCards??=[]).push({type:key,name:cls===Small?'Pharmacies France Mini':'Pharmacies France',preview:true,version:VERSION,documentationURL:'https://github.com/juju35/ha-pharmacies-france'});
 }
}
