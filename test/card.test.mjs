import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync,readdirSync } from "node:fs";
import { runInNewContext } from "node:vm";
const dir="custom_components/pharmacies_france/frontend/";
const source=readFileSync(dir+"pharmacies-france-card.js","utf8");
test("all split languages have the English keys",()=>{
 const files=readdirSync(dir).filter(x=>x.endsWith(".json"));
 assert.equal(files.length,21);
 const keys=path=>Object.keys(JSON.parse(readFileSync(path,"utf8"))).sort();
 for(const path of files)assert.deepEqual(keys(dir+path),keys("src/en.json"));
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
 el.setConfig({entity:"sensor.demo"});
 el.hass={language:"en",states:{},user:{is_admin:false}};
 const first=writes;
 el.render();
 assert.equal(writes,first);
 el.fill("<p>test</p>");
 assert.equal(writes,first+1);
 assert.equal(el.el,article);
 assert.equal(article.scrollTop,10);
 for(const rule of ["height:90px","border-radius:10px","width:40px"])assert.ok(source.includes(rule));
});
