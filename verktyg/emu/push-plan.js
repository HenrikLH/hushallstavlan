// Notisplanen som väggskärmen lämnar till väggdatorn (dagen, veckan, kalendern, middagen, att göra, födelsedagar).
// Kör: NOW=2026-10-18T12:00 LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/push-plan.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);await h.idle(1200);
 await r(`(D().events.push({title:'Tandläkare',date:today(),time:'15:30'},{title:'Fotboll',date:addDays(today(),2),time:'18:00'}),1)`);
 const P=JSON.parse(await r(`JSON.stringify(pushPlan())`));P.forEach(x=>console.log(x.typ.padEnd(5),new Date(x.t*1000).toLocaleString('sv-SE'),'|',x.titel,'|',x.text.replace(/\n/g,' / ')));
 const typ=new Set(P.map(x=>x.typ));assert.ok(!typ.has('mat'),'middagen borttagen');for(const t of ['dag','vecka','kal'])assert.ok(typ.has(t),'saknar '+t);
 assert.ok(P.some(x=>x.typ==='kal'&&x.titel==='Om 30 min: Tandläkare'),'kalendern 30 min innan');
 assert.ok(P.find(x=>x.typ==='vecka').text.includes('Fotboll'),'veckan har händelsen');
 assert.equal(new Set(P.map(x=>x.id)).size,P.length,'unika id');
 const nu=await r('Date.now()/1000');assert.ok(P.every(x=>x.d||x.t>nu-600),'inget gammalt')};
