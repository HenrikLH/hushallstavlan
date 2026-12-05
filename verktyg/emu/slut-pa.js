// "Slut på…" i Ny vara: vanliga varor som knappar (väggen: bara knappar, inget textfält). Kör: node verktyg/emu/run.js verktyg/emu/slut-pa.js
//   Väggen: LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/slut-pa.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const vagg=/"wall":"1"/.test(process.env.LS||'');
 if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(500)}
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);
 await pg.locator('[data-act="matTab"][data-id="inkop"]').click();await h.idle(800);
 await pg.locator('main [data-act="shopAdd"]').first().click();await h.idle(800);
 const b=pg.locator('.slut-g .slut-b');assert.ok(await b.count()>=8,'Minst åtta knappar');
 assert.equal(await pg.locator('#shop-name').count(),vagg?0:1,vagg?'Inget textfält på väggen':'Textfältet finns på telefonen');
 await h.shot('slut-pa-blad');
 const n=(await b.first().innerText()).trim();await b.first().click();await h.idle(900);await h.waitFlush();
 assert.ok(h.sheet('Inköp').some(r=>r.includes(n)),n+' tillagd i arket');
 assert.ok(!(await pg.locator('.slut-g .slut-b').allInnerTexts()).map(x=>x.trim()).includes(n),'Knappen försvinner när varan står på listan');
 console.log('OK slut-pa '+n)};
