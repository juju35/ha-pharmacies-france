window.demo=(dark)=>({
 language:"en",themes:{darkMode:dark},states:{"sensor.demo":{state:"open",attributes:{
 friendly_name:"Centre · 5 km",locations:[
 {id:"1",name:"Pharmacie des Tilleuls",km:0.45,status:"open",address:"8 place du Marché",hours:"Mo-Sa 09:00-19:30",week:[8,9,10,11,12,13,14].map(d=>({date:`2030-01-${String(d).padStart(2,"0")}`,hours:d===13?[]:d===12?[["09:00","13:00"]]:[["09:00","12:30"],["14:00","19:30"]]})),wheelchair:"yes",dispensing:"yes",next_change:"2030-01-08T19:30:00+01:00"},
 {id:"2",name:"Pharmacie du Port",km:1.2,status:"closed",next_change:"2030-01-09T08:30:00+01:00"},
 {id:"3",name:"Pharmacie du Parc",km:2.6,status:null}
 ]}}}
});
window.check=()=>{if(!window.card.shadowRoot.textContent.includes("Pharmacie"))throw Error("Card missing")};
