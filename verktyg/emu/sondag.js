// Söndagsplanering (M31): fem steg i ett blad, Nästa/Tillbaka, genvägar. Kör: node verktyg/emu/run.js verktyg/emu/sondag.js
//   Väggen: LS='{"wall":"1","me":""}' VP=1368x912
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(500)}
 await pg.locator('[data-act="nav"][data-id="mat"]').first().click();await h.idle(800);await pg.locator('[data-act="matTab"][data-id="vecka"]').click();await h.idle(800);
 await pg.locator('main [data-ref="M31"] [data-act="sond"]').click();await h.idle(800);
 const F='form[data-form="sond"]',rub=()=>pg.locator(F+' .sheet-head h2').innerText();
 const namn=['Veckan som gick','Kommande vecka','Maten','Vem gör vad','Klart'];
 for(let i=0;i<5;i++){assert.match(await rub(),new RegExp((i+1)+' av 5 · '+namn[i]),'Steg '+(i+1));assert.equal(await pg.locator(F+' .sond-p i.on').count(),1);
  if(i===0||i===2)await h.shot('sondag-'+(i+1));
  if(i<4){await pg.locator(F+' [data-act="sondSteg"][data-d="1"]').click();await h.idle(500)}}
 assert.match(await pg.locator(F).innerText(),/Varor på inköpslistan/,'Sista steget visar inköpslistan');
 await pg.locator(F+' [data-act="sondSteg"][data-d="-1"]').click();await h.idle(400);assert.match(await rub(),/4 av 5/,'Tillbaka');
 await pg.locator(F+' [data-act="sondSteg"][data-d="1"]').click();await h.idle(400);
 await pg.locator(F+' [data-act="sondGo"][data-id="inkop"]').click();await h.idle(900);
 assert.equal(await pg.locator(F).count(),0,'Bladet stängt');assert.equal(await pg.evaluate(()=>window.__d('S.matTab')),'inkop','Till Inköp');
 assert.doesNotMatch(await pg.locator('body').innerText(),/undefined|NaN/);
 console.log('OK sondag')};
