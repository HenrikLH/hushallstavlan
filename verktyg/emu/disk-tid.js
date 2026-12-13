// Diskmaskinen: beräknad tid per program och med/utan VarioSpeed före start (Henrik 13/12). Testläge med låtsasdata.
//   LS='{"haDemo":"1","wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/disk-tid.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-id="oversikt"]').click();await h.idle(900)
 await pg.locator('main [data-act="nav"][data-id="hus"]').first().click();await h.idle(1200);
 // maskinens egen beräkning lärs in när ett program går: Eco 50° med VarioSpeed tog 2 h 14 min enligt maskinen
 await pg.evaluate(()=>window.__d(`const d=haData().apparater.find(a=>a.typ==='disk');d.st='run';d.vario=true;d.pct=2;d.slut=new Date(Date.now()+131*60000).toISOString();haApps()`));await h.idle(300);
 await pg.evaluate(()=>window.__d(`const d=haData().apparater.find(a=>a.typ==='disk');d.st='ready';d.vario=false;d.pct=null;d.slut=null;render()`));await h.idle(500);
 await pg.locator('main .ha-ap[data-id="diskmaskin"]').click();await h.idle(900);
 const ov=pg.locator('#overlay');
 assert.match(await ov.locator('.ha-ring').innerText(),/ca\s*3\s*h\s*55\s*min/,'Ringen visar Eco 50° utan VarioSpeed');
 assert.match(await ov.innerText(),/3 h 55 min → 2 h 14 min/,'VarioSpeed-raden visar båda tiderna');
 await ov.locator('[data-act="haAppDel"][data-id="prog"]').click();await h.idle(600);
 const t=await ov.innerText();
 assert.match(t,/Intensiv 70°\s*ca 2 h 40 min\s*VarioSpeed 1 h 35 min/,'Programlistan visar tid och VarioSpeed');
 await h.shot('disk-tid-lista');
 await ov.locator('[data-act="haAppDel"][data-id="prog"]').click();await h.idle(400);
 await ov.locator('[data-act="haDiskVario"]').click();await h.idle(600);
 assert.match(await ov.locator('.ha-ring').innerText(),/2\s*h\s*14\s*min/,'Med VarioSpeed: maskinens inlärda tid utan ca');
 assert.doesNotMatch(await ov.locator('.ha-ring').innerText(),/ca/,'Inlärd tid utan ca');
 await h.shot('disk-tid');
};
