// Inköp öppet: den andra telefonens ändring syns inom ca 8 s (inkopPoll), utan omritning när inget ändrats. Kör: node verktyg/emu/run.js verktyg/emu/inkop-poll.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(500)}
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);await pg.locator('[data-act="matTab"][data-id="inkop"]').click();await h.idle(800);
 h.sheet('Inköp').push([false,'Pollingtest','1 st','Övrigt','','','','','poll1','egen','Cornelia',1000]);
 await pg.waitForFunction(()=>/Pollingtest/.test(document.querySelector('main').innerText),null,{timeout:12000});
 console.log('OK inkop-poll')};
