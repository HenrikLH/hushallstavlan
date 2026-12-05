// Verklig matkostnad: kvittots summa i Inköp (ekonomi.kvitto per vecka) jämförs med budgeten. Kör: node verktyg/emu/run.js verktyg/emu/kvitto.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(500)}
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);
 await pg.locator('[data-act="matTab"][data-id="inkop"]').click();await h.idle(800);
 if(!await pg.locator('main [data-act="kvitto"]').count()){await pg.locator('main input.check[data-act="shopToggle"]').first().click();await h.idle(900)}
 await pg.locator('main [data-act="kvitto"]').click();await h.idle(700);
 await pg.locator('form[data-form="kvitto"] [name="kv"]').fill('612');await pg.locator('form[data-form="kvitto"] .sheet-head .strong').click();await h.idle(1200);await h.waitFlush();
 assert.match(await pg.locator('main .wsum').innerText(),/Handlat för 612 kr/,'Kvittot syns i Inköp');
 await pg.locator('main [data-act="kvitto"]').click();await h.idle(700);await pg.locator('form[data-form="kvitto"] [name="kv"]').fill('88');await pg.locator('form[data-form="kvitto"] .sheet-head .strong').click();await h.idle(1200);await h.waitFlush();
 assert.match(await pg.locator('main .wsum').innerText(),/Handlat för 700 kr/,'Två kvitton läggs ihop');
 const e=JSON.parse(h.sheet('Inställningar').find(r=>r[0]==='ekonomi')[1]);assert.deepEqual(Object.values(e.kvitto)[0],[612,88],'Sparat i arket');
 await h.shot('kvitto-inkop');
 await pg.locator('main [data-act="kvitto"]').click();await h.idle(700);await pg.locator('[data-act="kvittoAngra"]').click();await h.idle(1200);
 assert.match(await pg.locator('main .wsum').innerText(),/Handlat för 612 kr/,'Senaste kvittot borttaget');
 console.log('OK kvitto')};
