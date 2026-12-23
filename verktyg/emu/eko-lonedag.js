// Lönedagen (Henrik 23/12): den 27:e eller bankdagen före. Ekonomi byter månad, en att göra-punkt och en notis kommer samma dag
// NOW=2026-12-23T07:00:00+01:00 node verktyg/emu/run.js verktyg/emu/eko-lonedag.js
const assert=require('assert');
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s),J=async s=>JSON.parse(await rd('JSON.stringify('+s+')'));
 assert.deepEqual(await J("['2026-10','2026-11','2026-12','2027-01','2027-02','2027-03','2027-06','2024-05'].map(lonDag)"),['2026-10-27','2026-11-27','2026-12-23','2027-01-27','2027-02-26','2027-03-25','2027-06-24','2024-05-27']);
 const t=await rd('today()'),m=await rd('thisMonth()');console.log('DAG',t,m);assert.equal(m,t>='2026-12-23'?'2027-01':'2026-12');
 assert.deepEqual(await J("[ekoDat('28','2027-01'),ekoDat('25','2027-01'),ekoDat('20','2027-01'),ekoDat('28','2027-02'),ekoDat('sista','2027-03')]"),['2026-12-28','2026-12-25','2027-01-20','2027-01-28','2027-02-28']);
 await rd("(updJSON('ekonomi',{},o=>{o.pott=1;o.shared=[{id:'h1',name:'Hyra',amount:9000}];delete o.lonK;return o}),render(),1)");await h.waitFlush();await h.idle(500);
 const pl=()=>J("pushPlan().filter(x=>/^lon-/.test(x.id))"),pkt=()=>J("D().tasks.filter(x=>/^lon-/.test(x.id))"),P=await pl();console.log('NOTIS',JSON.stringify(P));
 await rd("(ACT.nav('uppgifter'),1)");await h.idle(600);
 if(t<'2026-12-23'){assert.equal((await pkt()).length,0);assert.equal(P.length,t==='2026-12-22'?1:0);return}
 assert.equal(P.length,t==='2026-12-23'?1:0);if(P[0]){assert.equal(P[0].vem,'');assert.equal(await rd('new Date('+P[0].t*1000+').getHours()'),8);assert.ok(/januari/.test(P[0].text))}
 const q=await pkt();assert.equal(q.length,1);assert.equal(q[0].due,'2026-12-23');await h.shot('lon-attgora');
 // ny data från arket: punkten finns kvar, bara en gång. Tryck på raden öppnar Ekonomi på januari
 await rd("(setData(JSON.parse(JSON.stringify(D()))),render(),1)");await h.idle(300);assert.equal((await pkt()).length,1);
 await pg.locator('[data-act="taskEdit"][data-id="lon-2027-01"]').first().click();await h.idle(800);assert.equal(await rd('S.view'),'ekonomi');assert.ok(/Januari/.test(await pg.locator('#main').innerText()));await h.shot('lon-ekonomi');
 const D1=await pg.evaluate(()=>[...document.querySelectorAll('.ovl-i small')].map(e=>e.innerText));console.log('DATUM',JSON.stringify(D1));assert.ok(D1.some(x=>(t<='2026-12-28'?/28 dec/:/28 jan/).test(x)));
 // bocken: borta, sparad för båda, ingen notis
 await rd("(ACT.nav('uppgifter'),1)");await h.idle(600);await pg.locator('.check[data-id="lon-2027-01"]').first().click();await h.idle(900);await h.waitFlush();assert.equal((await pkt()).length,0);assert.equal((await J('ekoData()')).lonK,'2027-01');assert.equal((await pl()).length,0);
 await rd("(setData(JSON.parse(JSON.stringify(D()))),render(),1)");await h.idle(300);assert.equal((await pkt()).length,0);console.log('LONEDAG OK')};
