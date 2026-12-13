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
 await h.shot('hemkarta-enheter');
};
