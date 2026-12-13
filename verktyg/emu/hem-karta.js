// Smart hem som karta: inställning Kort/Karta gäller Översikten och Enheter. LS='{"haDemo":"1","dev":"1","hemVy":"karta"}'
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await h.idle(1500);
 await h.act('#nav [data-act="nav"][data-id="oversikt"]').catch(()=>{});await h.idle(900);
 const kart=await pg.locator('main .ot-hus.hus-karta .h3b.mini').count();
 await h.shot('hemkarta-oversikt');
 assert.equal(kart,1,'Översiktens Smart hem-ruta visar kartan');
 await pg.locator('main .ot-hus .segc button[data-id="kort"]').click();await h.idle(700);
 assert.equal(await pg.locator('main .ot-hus .h3b').count(),0,'Kort och reglage tillbaka');
 await pg.locator('main .ot-hus').first().waitFor();
 for(let i=0;i<3&&await pg.evaluate(()=>document.body.dataset.view)!=='hemmet';i++){await h.act('#nav [data-act="nav"][data-id="hemmet"]');await h.idle(900)}
 assert.equal(await pg.locator('main .h3b').count(),0,'Enheter visar kort');
 await pg.locator('main .hem-vy button[data-id="karta"]').click();await h.idle(1200);
 assert.equal(await pg.locator('main .h3b.mini').count(),1,'Enheter visar kartan');
 assert.equal(await pg.locator('main .h3b-kn').count(),0,'Ingen knapprad under kartan');
 assert.ok(await pg.locator('main .hus-sc').count()>0,'Scener är en del av sidan');
 assert.equal(await pg.locator('main .hem-kort').count(),0,'Inga födelsedags-/ekonomikort i kartläget');
 assert.equal(await pg.locator('main [data-act="nav"][data-id="hem3d"]').count(),0,'Hemmet i 3D ligger inte i vyn');
 assert.equal(await pg.locator('main .hem-r[data-act="settings"]').count(),0,'Ingen inställningsrad i vyn');
 await h.shot('hemkarta-enheter');
 await pg.evaluate(()=>window.__d('(ACT.settings(),1)'));await h.idle(900);
 assert.ok(await pg.locator('[data-act="h3dOppna"]').count()>0,'Hemmet i 3D finns i inställningarna');
};
