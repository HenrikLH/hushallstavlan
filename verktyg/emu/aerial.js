// Aerial (designval för väggen, Henrik 20/12): välj Aerial i Inställningar → Utseende → Design, Översikten ritas på landskapet.
// Kör: LS='{"wall":"1","me":"","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/aerial.js
// Med AERIAL=1 i LS ("aerial":"1") testas uppstart med valet redan påslaget. Telefonen har Aerial sedan 21/12.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),wall=await r('S.wall');
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click();await h.idle(600);
 const n=await pg.locator('[data-act="uiVersion"][data-id="ae"]').count();
 assert.equal(n,1,'Aerial finns bland designvalen');
 if(!wall){if(!await r(`document.documentElement.classList.contains('aerial')`)){await pg.locator('[data-act="uiVersion"][data-id="ae"]').first().click();await h.idle(900)}
  assert(await r(`document.documentElement.classList.contains('aerial')&&document.documentElement.classList.contains('glas')`),'Aerial i telefonen');assert.equal(await r('themeNow()'),'dark');
  await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
  await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1500);
  assert(await r(`getComputedStyle(document.body,'::before').backgroundImage.includes('url(')`),'landskapet ligger bakom telefonen');
  assert(await r(`!document.querySelector('.ot-land')||getComputedStyle(document.querySelector('.ot-land')).display==='none'`),'Skogs egen himmel dold');
  await h.shot('aerial-telefon');console.log('telefon: aerial ok');return}
 if(!await r(`document.documentElement.classList.contains('aerial')`)){await pg.locator('[data-act="uiVersion"][data-id="ae"]').first().click();await h.idle(900)}
 assert.equal(await r(`localStorage.getItem('ht.aerial')`),'1');assert(await r(`document.documentElement.classList.contains('aerial')&&document.documentElement.classList.contains('skog')`),'Aerial bygger på Skog');
 await h.shot('aerial-installningar');
 await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1500);
 assert.equal(await pg.locator('.aer').count(),0,'Översikten har Glas-layouten (Henrik 21/12)');assert(await pg.locator('.ov-dh.idag').count(),'Glas-översiktens kalender finns');
 assert(await r(`getComputedStyle(document.documentElement).getPropertyValue('--aer-img').length>1000`),'landskapet är målat');
 assert(await r('sidoOn()'),'menyn ligger till vänster');
 assert(await r(`getComputedStyle(document.body,'::before').backgroundImage.includes('url(')`),'landskapet ligger bakom Översikten');
 await h.shot('aerial-oversikt');
 await pg.locator('#nav [data-id="vader"]').first().click();await h.idle(1200);assert(await r(`getComputedStyle(document.querySelector('.nw-r')).borderTopLeftRadius!=='0px'`),'Väder har kvar sin vänstra spalt');await h.shot('aerial-vader');
 // tillbaka till Skog: Översikten blir som förut
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click().catch(()=>{});await h.idle(600);
 await pg.locator('[data-act="uiVersion"][data-id="h"]').first().click();await h.idle(800);
 assert.equal(await r(`localStorage.getItem('ht.aerial')`),null);assert.equal(await r(`document.documentElement.classList.contains('aerial')`),false);
 await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1200);assert(!await r(`getComputedStyle(document.body,'::before').backgroundImage.includes('url(')`),'Skog igen');
 console.log('aerial ok')}
