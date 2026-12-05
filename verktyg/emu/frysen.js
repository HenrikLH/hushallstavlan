// I frysen (M30): lägg till från veckans rätter, äta en portion, sparas i onskelista {frys:1}. Kör: node verktyg/emu/run.js verktyg/emu/frysen.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const vagg=/"wall":"1"/.test(process.env.LS||'');
 if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(500)}
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);await pg.locator('[data-act="matTab"][data-id="vecka"]').click();await h.idle(800);
 const kort=pg.locator('main [data-ref="M30"]');assert.equal(await kort.count(),1,'Frys-kortet finns');
 await kort.locator('[data-act="frysNy"]').click();await h.idle(700);
 const F='form[data-form="frys"]';const b=pg.locator(F+' [data-act="frysVal"]');assert.ok(await b.count()>=2,'Veckans rätter som knappar');
 const t=(await b.first().innerText()).trim();await b.first().click();await h.idle(400);
 await pg.locator(F+' [data-act="frysNyN"][data-d="1"]').click();await h.idle(300);await pg.locator(F+' [data-act="frysNyN"][data-d="1"]').click();await h.idle(300);
 await h.shot('frys-blad');
 await pg.locator(F+' .sheet-head .strong').click();await h.idle(1200);await h.waitFlush();
 assert.match(await kort.innerText(),new RegExp(t.slice(0,12).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),'Rätten står i frysen');assert.match(await kort.innerText(),/4 portioner/,'Fyra portioner');
 const o=JSON.parse(h.sheet('Inställningar').find(r=>r[0]==='onskelista')[1]).find(x=>x&&x.frys);assert.equal(o.l[0].n,4,'Sparat i arket');
 await kort.locator('[data-act="frysStep"][data-d="-1"]').first().click();await h.idle(1000);
 assert.match(await kort.innerText(),/3 portioner/,'Åt en portion');
 await kort.evaluate(e=>e.scrollIntoView({block:'center'}));await h.idle(300);await h.shot('frys-kort');
 assert.ok(!(await pg.evaluate(()=>window.__d('JSON.stringify(typeof wishes==="function"?wishes():[])'))).includes('frys'),'Inte en önskan');
 console.log('OK frysen '+t)};
