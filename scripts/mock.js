// Invented pharmacies, on a Tuesday at 18:35 (window.NOW).
window.NOW="2030-01-08T18:35:00+01:00";
const week=(usual,today=usual)=>[8,9,10,11,12,13,14].map(d=>({date:`2030-01-${String(d).padStart(2,"0")}`,hours:d===8?today:d===13?[]:d===12?[["09:00","13:00"]]:usual}));
const SPLIT=[["09:00","12:30"],["14:00","19:30"]];
window.demo=(dark)=>({
 language:"en",themes:{darkMode:dark},states:{"sensor.demo":{state:"open",attributes:{
 friendly_name:"Centre · 5 km",open_count:2,locations:[
 {id:"1",name:"Pharmacie des Tilleuls",km:0.45,lat:48.1,lon:-1.6,status:"open",address:"8 place du Marché",phone:"01 99 00 12 34",website:"https://example.org",week:week(SPLIT),wheelchair:"yes",dispensing:"yes",next_change:"2030-01-08T19:30:00+01:00"},
 {id:"2",name:"Pharmacie du Port",km:1.2,lat:48.2,lon:-1.6,status:"open",week:week([["09:30","19:00"]]),next_change:"2030-01-08T19:00:00+01:00",wheelchair:"yes"},
 {id:"3",name:"Pharmacie du Centre",km:1.9,lat:48.3,lon:-1.6,status:"closed",week:week(SPLIT,[["09:00","13:00"]]),next_change:"2030-01-09T09:00:00+01:00"},
 {id:"4",name:"Pharmacie du Parc",km:2.6,lat:48.4,lon:-1.6,status:null}
 ]}}}
});
window.check=()=>{if(!window.card.shadowRoot.textContent.includes("Pharmacie"))throw Error("Card missing")};
