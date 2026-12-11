// Telefonens Väder som väggens dashboard (W18, prov). LS='{"dev":"1","wxtel":"1"}' node verktyg/emu/run.js verktyg/emu/vader-telefon.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').click();await h.idle(1000);
 await pg.locator('[data-act="nav"][data-id="vader"]').first().click();await h.idle(1500);
 assert.ok(await pg.locator('.rl-vtel .nw-tel').count(),'telefonens väderdashboard saknas');
 assert.equal(await pg.locator('.rl-vtel .nw-l').count(),0,'himmelpanelen ska inte visas på telefonen (Henrik 12/12)');
 assert.ok(await pg.locator('.rl-vtel .wxC-col').count()>=5,'dagskurvan saknas');
 assert.ok(await pg.locator('.rl-vtel .nw-r .nw-d>button').count()>=7,'9-dagarslistan saknas');
 const ov=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(ov<=1,'sidan är bredare än skärmen ('+ov+' px)');
 await h.shot('vader-telefon-'+(process.env.THEME||'light'));
 await pg.evaluate(()=>{document.querySelector('.rl-vtel .nw-d').scrollIntoView({block:'start'});scrollBy(0,-60)});await h.idle(800);await h.shot('vader-telefon-'+(process.env.THEME||'light')+'-2');
 await pg.evaluate(()=>{document.querySelector('.rl-vtel .nw-ts').scrollIntoView({block:'end'});scrollBy(0,120)});await h.idle(800);await h.shot('vader-telefon-'+(process.env.THEME||'light')+'-3');
 await pg.evaluate(()=>scrollTo(0,0));await h.idle(300);
 await pg.locator('.rl-vtel .wxC-k button[data-id="1"]').click();await h.idle(600);
 assert.equal(await pg.locator('.rl-vtel .wxC-k button[data-id="1"]').getAttribute('aria-pressed'),'true','1 h går inte att välja');
 await pg.locator('.rl-vtel .wxC-k button[data-id="3"]').click();await h.idle(400);
 await pg.locator('.rl-vtel .nw-d>button').nth(1).click();await h.idle(900);
 assert.equal(await pg.evaluate(()=>window.__d('S.sheet')),'wxDay','trycket på en dag öppnar inte dagens väder');
 await pg.keyboard.press('Escape');await pg.evaluate(()=>window.__d('(closeSheets(),1)'));await h.idle(1200);
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').click();await h.idle(800);
 assert.ok(await pg.locator('.ot').count(),'Översikt kommer inte tillbaka');
};
