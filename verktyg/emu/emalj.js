// Emalj (designval i Utvecklarläge, gjord med skillen frontend-design): byter från Skog i Inställningar och tar bilder av Översikt, Mat och Hemmet.
// Kör: T3DEMO=1 NOW=2026-11-28T12:10:00+01:00 LS='{"ovny":"h","dev":"1","haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/emalj.js  (väggen: LS med emalj=1 och wall=1)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),p=process.env.PRE||'emalj';
 const wall=await r('S.wall');let em=await r(`document.documentElement.classList.contains('emalj')`);
 if(!em&&!wall){await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click();await h.idle(600);
  await pg.locator('[data-act="uiVersion"][data-id="em"]').first().click();await h.idle(900);await h.shot(p+'-installningar');
  em=await r(`document.documentElement.classList.contains('emalj')&&document.documentElement.classList.contains('skog')`);assert(em,'Emalj valt');
  assert.equal(await r(`localStorage.getItem('ht.emalj')`),'1');await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600)}
 assert(em,'Emalj-klassen saknas');
 assert.equal(await r(`getComputedStyle(document.body).fontFamily.split(',')[0].replace(/['"]/g,'')`),'Archivo');
 const go=async v=>{const b=pg.locator('#nav [data-id="'+v+'"]').first();await pg.mouse.wheel(0,-3000);await h.idle(400);if(!await b.click({timeout:2500}).then(()=>1,()=>0))await r(`ACT.nav('${v}')`);await h.idle(1300);assert.equal(await r('S.view'),v)};
 await go('oversikt');await h.shot(p+'-oversikt');if(wall){await go('mat');await h.shot(p+'-mat');return}
 await pg.mouse.wheel(0,700);await h.idle(700);await h.shot(p+'-oversikt-scroll');
 await go('mat');await h.shot(p+'-mat');await go('hemmet');await h.shot(p+'-hemmet');
};
