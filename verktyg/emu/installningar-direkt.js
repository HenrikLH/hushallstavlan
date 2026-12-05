// Inställningar sparar direkt (prefSpara): städtid ändras utan Spara, bladet är kvar öppet, Klar stänger. Kör: node verktyg/emu/run.js verktyg/emu/installningar-direkt.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const f='form[data-form="settings"]';
 await pg.locator('[data-act="settings"]').first().click();await h.idle(900);
 assert.equal(await pg.locator(f+' .sheet-head button.strong').textContent(),'Klar','Knappen heter Klar');
 const wd=pg.locator(f+' [name="wd"]');assert.ok(await wd.count(),'Städtid finns');
 await wd.evaluate(e=>{e.value=String(Number(e.value||20)+5);e.dispatchEvent(new Event('change',{bubbles:true}))});await h.idle(1500);
 assert.ok(h.sheet('Inställningar').some(r=>r[0]==='stadtid_vardag'&&String(r[1])==='25'),'Sparat i arket utan Spara');
 assert.ok(await pg.locator(f).isVisible(),'Bladet är kvar');
 await pg.locator(f+' .sheet-head button.strong').click();await h.idle(800);assert.equal(await pg.locator(f).count(),0,'Klar stänger');
 console.log('OK installningar-direkt')};
