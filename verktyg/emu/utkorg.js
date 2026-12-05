// Utkorgen syns (utkTick): osänd ändring i över 10 s ger orange prick på profilknappen och "Sparat" när den kommit fram.
// Kör: SLOW=14000 node verktyg/emu/run.js verktyg/emu/utkorg.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{pg.setDefaultTimeout(45000);await pg.waitForFunction(()=>document.body.dataset.view&&!document.querySelector('.setup'),null,{timeout:45000});
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);
 await pg.locator('[data-act="matTab"][data-id="inkop"]').click();await h.idle(800);
 const p=()=>pg.evaluate(()=>document.documentElement.classList.contains('utk'));
 await pg.locator('input.check[data-act="shopToggle"]').first().click();await pg.waitForTimeout(3000);
 assert.equal(await p(),false,'Ingen prick de första sekunderna');
 const t0=Date.now();await pg.waitForFunction(()=>document.documentElement.classList.contains('utk'),null,{timeout:30000});const kv=await pg.evaluate(()=>window.__d('OUTBOX.length'));console.log('prick efter',Math.round((Date.now()-t0)/1000)+3,'s, i utkorgen',kv);assert.ok(kv>0,'Prick bara när något väntar');await h.shot('utkorg-prick');
 await pg.waitForFunction(()=>!document.documentElement.classList.contains('utk'),null,{timeout:30000});
 assert.match(await pg.locator('#toast').textContent(),/Sparat/,'Sparat visas');
 console.log('OK utkorg')};
