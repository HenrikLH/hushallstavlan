// Diskmaskinen: Starta på väggen ska starta disken (Henrik 17/12: inget hände). Testläge med låtsasdata.
//   LS='{"haDemo":"1","wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/disk-start.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-id="oversikt"]').click();await h.idle(900)
 await pg.evaluate(()=>window.__d(`const d=haData().apparater.find(a=>a.typ==='disk');d.st='inactive';d.fjarr=true;d.dorr='open';d.pct=null;d.slut=null;render()`));await h.idle(500);
 await pg.locator('[data-id="diskmaskin"]').first().click();await h.idle(900);
 const ov=pg.locator('#overlay');
 // ikonen överst slår bara på maskinen (Henrik 18/12)
 await ov.locator('[data-act="haDiskPa"]').click();await h.idle(400);
 assert.match(await pg.locator('#toast').innerText(),/Slår på diskmaskinen/,'Ikonen slår på');
 assert.equal(await pg.evaluate(()=>window.__d(`haData().apparater.find(a=>a.typ==='disk').st`)),'inactive','Ikonen startar inget program');
 assert.ok(await ov.locator('[data-act="haDiskPa"].on').count(),'Ikonen lyser när maskinen är på');
 await h.shot('disk-pa');
 const b=ov.locator('[data-act="haDisk"]');await h.shot('disk-fore');
 await b.first().click();await h.idle(900);
 console.log('AFTER',await pg.evaluate(()=>window.__d(`JSON.stringify({id:S.haAppId,st:haData().apparater.find(a=>a.typ==='disk').st})`)));
 await h.shot('disk-efter');
 assert.equal(await pg.evaluate(()=>window.__d(`haData().apparater.find(a=>a.typ==='disk').st`)),'run','Disken startade');
 // luckan står kvar som öppen i HA när maskinen är av (Henrik 17/12): ska inte spärra
 // fjärrstart av: knappen är dämpad men säger varför när man trycker
 await pg.evaluate(()=>window.__d(`const d=haData().apparater.find(a=>a.typ==='disk');d.st='ready';d.fjarr=false;render()`));await h.idle(500);
 await ov.locator(`[data-act="haDisk"]`).click({force:true});await h.idle(400);
 assert.match(await pg.locator('#toast').innerText(),/Fjärrstart är av/,'Tryck med fjärrstart av förklarar varför');
 assert.equal(await pg.evaluate(()=>window.__d(`haData().apparater.find(a=>a.typ==='disk').st`)),'ready','Startar inte utan fjärrstart');
 await h.shot('disk-fjarr-av');
};
