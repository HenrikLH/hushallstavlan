// Väggen, Skog/Glas: ön ligger där namnet stod överst till vänster på Översikt och fälls ut nedåt; tavlan får hela höjden. Andra sidor: längst ner.
// Kör: LS='{"wall":"1","me":"","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/navx-vagg-topp.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);await r(`(S.view='oversikt',render(),1)`);await h.idle(1400);
 const m=JSON.parse(await r(`JSON.stringify({topp:document.documentElement.classList.contains('navx-topp'),o:document.querySelector('#navx .nx-o').getBoundingClientRect().top,last:[...document.querySelectorAll('#main *')].reduce((a,e)=>Math.max(a,e.getBoundingClientRect().bottom),0),h:innerHeight})`));
 assert.ok(m.topp&&m.o<60,'ön överst');assert.ok(m.h-m.last<30,'tavlan går nästan ända ner: '+(m.h-m.last));
 await pg.locator('#navx .nx-otop').click();await h.idle(1400);assert.equal(await r('NX.o'),true);
 const g=await r(`document.querySelector('#navx .nx-grab').getBoundingClientRect().top>document.querySelector('#navx .nx-og').getBoundingClientRect().top`);assert.ok(g,'handtaget nederst');
 await pg.locator('#navx .nx-dim').click({position:{x:1300,y:880}});await h.idle(900);
 const b=await pg.locator('#navx .nx-o').boundingBox();await pg.mouse.move(b.x+b.width/2,b.y+b.height/2);await pg.mouse.down();for(let i=1;i<=6;i++){await pg.mouse.move(b.x+b.width/2,b.y+b.height/2+i*10);await pg.waitForTimeout(16)}await pg.mouse.up();await h.idle(900);
 assert.equal(await r('NX.o'),true,'svep ned öppnar när ön är överst');
 await pg.locator('#navx .nx-og [data-id="kalender"]').click();await h.idle(1200);
 assert.equal(await r(`document.documentElement.classList.contains('navx-topp')`),false,'längst ner på andra sidor')};
