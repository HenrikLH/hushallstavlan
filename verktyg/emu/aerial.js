// Aerial (designval för väggen, Henrik 20/12): välj Aerial i Inställningar → Utseende → Design, Översikten ritas på landskapet.
// Kör: LS='{"wall":"1","me":"","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/aerial.js
// Med AERIAL=1 i LS ("aerial":"1") testas uppstart med valet redan påslaget. Telefonen ska inte erbjuda Aerial.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),wall=await r('S.wall');
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click();await h.idle(600);
 const n=await pg.locator('[data-act="uiVersion"][data-id="ae"]').count();
 if(!wall){assert.equal(n,0,'Aerial erbjuds bara på väggen');console.log('telefon: inget Aerial-val');return}
 assert.equal(n,1,'Aerial finns bland designvalen på väggen');
 if(!await r(`document.documentElement.classList.contains('aerial')`)){await pg.locator('[data-act="uiVersion"][data-id="ae"]').first().click();await h.idle(900)}
 assert.equal(await r(`localStorage.getItem('ht.aerial')`),'1');assert(await r(`document.documentElement.classList.contains('aerial')&&document.documentElement.classList.contains('skog')`),'Aerial bygger på Skog');
 await h.shot('aerial-installningar');
 await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1500);
 assert.equal(await pg.locator('.aer').count(),1,'Översikten ritas som Aerial');
 assert(await r(`getComputedStyle(document.documentElement).getPropertyValue('--aer-img').length>1000`),'landskapet är målat');
 assert(await r('sidoOn()'),'menyn ligger till vänster');
 for(const s of ['#clock','.aer-wx','.aer-kal .ov-dh.idag','.aer-delar .aer-del'])assert(await pg.locator(s).count(),'saknas: '+s);
 console.log('rader:',(await pg.locator('.aer-r').allTextContents()).map(x=>x.trim()).join(' | '));
 await h.shot('aerial-oversikt');
 await pg.locator('.aer-wx').click();await h.idle(1000);assert.equal(await r('S.view'),'vader','vädret öppnar Väder');
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1000);
 await pg.locator('.aer-h[data-id="stad"]').click();await h.idle(1000);assert.equal(await r('S.view'),'stad','rubriken Städ öppnar Städ');
 // tillbaka till Skog: Översikten blir som förut
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click().catch(()=>{});await h.idle(600);
 await pg.locator('[data-act="uiVersion"][data-id="h"]').first().click();await h.idle(800);
 assert.equal(await r(`localStorage.getItem('ht.aerial')`),null);assert.equal(await r(`document.documentElement.classList.contains('aerial')`),false);
 await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1200);assert.equal(await pg.locator('.aer').count(),0,'Skog igen');
 console.log('aerial ok')}
