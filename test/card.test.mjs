import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync,readdirSync } from "node:fs";
import { runInNewContext } from "node:vm";
const dir="custom_components/pharmacies_france/frontend/";
const source=readFileSync(dir+"pharmacies-france-card.js","utf8");
test("all split languages have the English keys",()=>{
 const files=readdirSync(dir).filter(x=>x.endsWith(".json"));
 assert.equal(files.length,21);
 const read=path=>JSON.parse(readFileSync(path,"utf8"));
 const keys=table=>Object.keys(table).filter(k=>!k.startsWith("n_open_")).sort();
 const holes=text=>(text.match(/\{\w+\}/g)||[]).join();
 const en=read("src/en.json");
 for(const path of files){
  const table=read(dir+path);
  assert.deepEqual(keys(table),keys(en),path);
  for(const key of keys(en))assert.equal(holes(table[key]),holes(en[key]),`${path} ${key}`);
  for(const form of new Intl.PluralRules(path.slice(0,-5)).resolvedOptions().pluralCategories){
   // The same as the others in some languages
   if(form==="one"&&!table.n_open_one)continue;
   assert.match(table["n_open_"+form]??"",/\{n\}/,`${path} ${form}`);
  }
 }
});
test("charter, same content, redraw and scroll",()=>{
 const types=new Map();
 let writes=0;
 const article={scrollTop:10,querySelector(){return null},querySelectorAll(){return []},addEventListener(){},set innerHTML(value){this.html=value;writes++}};
 class Element{attachShadow(){this.shadowRoot={querySelector:()=>article};return this.shadowRoot}}
 const window={addEventListener(){}};
 runInNewContext(source,{HTMLElement:Element,window,document:{addEventListener(){},visibilityState:"hidden"},customElements:{define:(k,v)=>types.set(k,v),get:k=>types.get(k)},location:{pathname:"/"},setTimeout(){},setInterval(){},clearInterval(){},URL,console});
 assert.equal(window.customCards.length,2);
 const Card=types.get("pharmacies-france-card");
 const el=new Card();
 el.draw=html=>{article.innerHTML=html};
 el.setConfig({entity:"sensor.demo"});
 el.hass={language:"en",states:{},user:{is_admin:false}};
 const first=writes;
 el.render();
 assert.equal(writes,first);
 // The house changes, not what the card shows
 let draws=0;
 const render=el.render.bind(el);
 el.render=()=>{draws++;render()};
 for(let i=0;i<50;i++)el.hass={...el.h,states:{...el.h.states,"sensor.elsewhere":{state:i}}};
 assert.ok(draws<=1,`${draws} draws`);
 el.fill("<p>test</p>");
 assert.equal(writes,first+1);
 assert.equal(el.el,article);
  for(const rule of ["height:90px","border-radius:10px","width:40px"])assert.ok(source.includes(rule));
});

test("the folded mini card keeps the illustrated header, its pill and its ground",()=>{
 const types=new Map();
 const article={querySelector(){return null},querySelectorAll(){return []},addEventListener(){},set innerHTML(value){this.html=value}};
 class Element{attachShadow(){this.shadowRoot={querySelector:()=>article};return this.shadowRoot}}
 runInNewContext(source,{HTMLElement:Element,window:{},document:{},customElements:{define:(k,v)=>types.set(k,v),get:k=>types.get(k)},console});
 const draw=(attributes,config={},states)=>{
  const el=new (types.get("pharmacies-france-mini-card"))();
  el.draw=html=>{article.innerHTML=html};
  el.setConfig({entity:"sensor.demo",...config});
  el.hass={language:"en",states:states??{"sensor.demo":{state:"open",attributes:{locations:attributes}}}};
  return article.html;
 };
 const html=draw([{id:"1",name:"Test pharmacy",km:.31,status:"open",next_change:"2030-01-08T19:30:00+01:00"}]);
 for(const part of ['class="scene"','class="strip"','class="badge"',"s-ok","Test pharmacy","Closes Jan 8","1 open","aria-expanded"])assert.ok(html.includes(part),part);
 assert.ok(!html.includes("<section>"));
 assert.ok(draw([{id:"1",name:"Test",km:1,status:"closed"}],{},{"sensor.demo":{state:"closed",attributes:{locations:[{id:"1",name:"Test",km:1,status:"closed"}]}}}).includes("All closed"));
 assert.ok(!/ d="(undefined)?"/.test(html));
 assert.ok(draw([{id:"1",name:"Test",km:1,status:null}]).includes("s-idle"));
 assert.ok(draw([{id:"1",name:"Test",km:1,status:null,holiday:true}]).includes("Public holiday · hours not published"));
 const unfold=(rows,opened)=>{
  const el=new (types.get("pharmacies-france-card"))();
  el.draw=html=>{article.innerHTML=html};
  el.setConfig({entity:"sensor.demo"});
  el.hass={language:"en",states:{"sensor.demo":{state:"open",attributes:{locations:rows}}}};
  if(opened)el.detail=opened,el.render();
  return article.html;
 };
 const hours=unfold([{id:"1",name:"Test",km:1,status:"open",hours:"Mo-Fr 09:00-12:30",week:[{date:"2026-12-31",hours:[["09:00","12:30"]]},{date:"2027-01-01",hours:[],holiday:true,unsure:true},{date:"2027-01-02",hours:[]},{date:"2027-01-03",hours:[["00:00","24:00"]]}]}],"1");
 for(const part of ["Today","9:00","12:30","Friday, Jan 1","Public holiday · hours not published","Saturday","Closed","Open 24 hours"])assert.ok(hours.includes(part),part);
 assert.ok(!hours.includes("Mo-Fr"));
 assert.ok(unfold([{id:"1",name:"Test",km:1,hours:"on request",week:null}],"1").includes("on request"));
 const above=html=>{assert.equal(html.split("pharmacie-de-garde.ameli.fr").length,2);return html.indexOf("pharmacie-de-garde.ameli.fr")<html.indexOf('data-action="open"')};
 assert.ok(above(unfold([{id:"1",name:"Test",km:1,status:"closed"}])));
 assert.ok(!above(unfold([{id:"1",name:"Test",km:1,status:"open"}])));
 const place={id:"1",name:"Test",km:.45,status:"open",lat:48.1,lon:-1.6};
 assert.ok(unfold([place],"1").includes('href="https://www.google.com/maps/dir/?api=1&amp;destination=48.1,-1.6"'));
 for(const wrong of [{lat:null},{lon:"x"},{lat:undefined}])assert.ok(!unfold([{...place,...wrong}],"1").includes("maps/dir"));
 assert.ok(unfold([place]).includes("450 m"));
 assert.ok(!unfold([{...place,website:"javascript:alert(1)",phone:"<b>"}],"1").includes("javascript:"));
 // Hours nobody knows have no bar of their own
 assert.ok(unfold([{id:"1",name:"Test",km:1,status:null}]).includes('class="line none"'));
 const many=unfold(Array.from({length:12},(_,i)=>({id:String(i),name:"Test",km:i,status:null})));
 assert.equal(many.split('data-action="open"').length,6);
 assert.ok(many.includes("Show the others · 7"));
 const gone=draw([],{},{});
 for(const part of ["s-alert","Entity not found","sensor.demo"])assert.ok(gone.includes(part),part);
 assert.ok(!draw([],{illustration:false}).includes('class="scene"'));
});
