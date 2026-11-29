// Liquid Glass (designval Glas): bilder av Översikt, Mat, Hemmet och Inställningar. Kör med LS ovny=h (Skog) och glas=1.
// Kör: T3DEMO=1 NOW=2026-11-28T12:10:00+01:00 LS='{"ovny":"h","glas":"1","haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/glas.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),p=process.env.PRE||'glas';
 const wall=await r('S.wall');if(process.env.CSS)await pg.addStyleTag({content:process.env.CSS});
 let glas=await r(`document.documentElement.classList.contains('glas')`);console.log('glas-klass',glas);
 if(!glas&&!wall&&!process.env.SKOG){ // byt från Skog till Glas i Inställningar → Utseende → Design
  await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click();await h.idle(600);
  await pg.locator('[data-act="uiVersion"][data-id="lg"]').first().click();await h.idle(900);await h.shot(p+'-installningar');
  glas=await r(`document.documentElement.classList.contains('glas')&&document.documentElement.classList.contains('skog')`);assert(glas,'Glas valt');
  assert.equal(await r(`localStorage.getItem('ht.glas')`),'1');await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600)}
 if(!wall){await pg.locator('#nav [data-id="oversikt"]').first().click().catch(()=>r(`ACT.nav('oversikt')`))}else await r(`ACT.nav('oversikt')`);
 await h.idle(1500);assert.equal(await r('S.view'),'oversikt');await h.shot(p+'-oversikt');
 if(wall){await r(`ACT.nav('hemmet')`);await h.idle(1500);await h.shot(p+'-hemmet');return}
 await pg.mouse.wheel(0,500);await h.idle(700);await h.shot(p+'-oversikt-scroll');
 await pg.locator('#nav [data-id="mat"]').first().click();await h.idle(1200);await h.shot(p+'-mat');
 await pg.locator('#nav [data-id="hemmet"]').first().click().catch(()=>{});await h.idle(1200);await h.shot(p+'-hemmet');if(process.env.DUMP)console.log(await r(`[...new Set([...document.querySelectorAll('main *')].filter(e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect();return b.width>60&&b.height>40&&s.backgroundColor!=='rgba(0, 0, 0, 0)'}).map(e=>e.tagName+'.'+[...e.classList].join('.')+' '+getComputedStyle(e).backgroundColor+' bf:'+getComputedStyle(e).backdropFilter))].join('\\n')`));
};
