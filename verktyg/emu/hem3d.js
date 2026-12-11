// Hemmet i 3D (utvecklarläge): renderad bild + enhetsprickar. LS='{"haDemo":"1","dev":"1"}' node verktyg/emu/run.js verktyg/emu/hem3d.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await h.idle(1500);for(let i=0;i<3&&await pg.evaluate(()=>document.body.dataset.view)!=='hemmet';i++){await h.act('#nav [data-act="nav"][data-id="hemmet"]');await h.idle(900)}
 await h.act('main [data-act="nav"][data-id="hem3d"]');await h.idle(1500);
 const im=pg.locator('main .h3b img');assert.equal(await im.count(),1,'Bilden finns');
 assert.ok(await im.evaluate(e=>e.complete&&e.naturalWidth>500),'Bilden laddad');
 await h.shot('hem3d-1');
 await pg.locator('main [data-act="h3bKvall"]').click();await h.idle(500);
 assert.match(await pg.locator('main .h3b img').getAttribute('src'),/kvall|dag/,'Dag/kväll växlar');
 await pg.locator('main [data-act="h3dFlytta"]').click();await h.idle(400);
 if(!await pg.locator('main .h3b-p').count()){await pg.locator('main [data-act="h3dSatt"]').first().click();await h.idle(600)}
 const p=pg.locator('main .h3b-p').first(),id=await p.getAttribute('data-id'),pb=await p.boundingBox();
 await pg.mouse.move(pb.x+pb.width/2,pb.y+20);await pg.mouse.down();await pg.mouse.move(pb.x+pb.width/2+40,pb.y+60,{steps:6});await pg.mouse.up();await h.idle(600);
 const q=await pg.evaluate(i=>window.__d('JSON.stringify((h3dGet().q||{})["'+i+'"]||null)'),id);
 assert.notEqual(q,'null','Platsen sparad');
 await pg.locator('main [data-act="h3dFlytta"]').click();await h.idle(400);
 await h.shot('hem3d-2');
 assert.doesNotMatch(await pg.locator('main').innerHTML(),/undefined|NaN/,'Inget odefinierat');
};
