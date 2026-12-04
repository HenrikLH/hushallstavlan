// Väggens Dynamic Island (Henrik 4/12 valde A): menyn till vänster sköter navigeringen, det som är igång ligger som ringar
// i en egen svart kapsel längst ner i spalten. Ingen svävande ö. Tryck eller håll på en ring fäller ut en panel med information och knappar.
// Kör: LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/vagg-o-spalt.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1200);
 assert.equal(await r(`document.getElementById('nav').classList.contains('sido')`),true,'menyn som spalt');
 assert.equal(await r(`!!document.querySelector('#navx .nx-o')`),false,'ingen svävande ö på väggen');
 const n=await r(`document.querySelectorAll('.nav.sido .sido-liv.sido-a .sido-o').length`);console.log('ringar',n);assert.ok(n>=1&&n<=2,'1–2 ringar i kapseln');
 const kaps=await r(`(()=>{const k=document.querySelector('.sido-liv').getBoundingClientRect(),t=document.querySelector('.nav-tog').getBoundingClientRect();return [Math.round(k.bottom),Math.round(t.top),innerHeight]})()`);console.log('kapsel/knapp',kaps);
 assert.ok(kaps[0]<=kaps[1],'kapseln ovanför spaltens knapp');await h.shot('vagg-o-spalt');
 // ritas inte om när inget ändrats
 await r(`(window.__k=document.querySelector('.sido-liv .sido-o'),render(),1)`);await h.idle(400);assert.equal(await r(`window.__k===document.querySelector('.sido-liv .sido-o')`),true,'samma knapp efter omritning');
 await r(`(S.view='kalender',render(),1)`);await h.idle(800);await pg.locator('.sido-liv .sido-o').first().click();await h.idle(700);
 assert.equal(await r(`!!document.querySelector('.sido-q')`),true,'tryck fäller ut kapseln');await pg.locator('.sido-q .sido-qg').click();await h.idle(900);console.log('Öppna →',await r('S.view'));
 assert.notEqual(await r('S.view'),'kalender','Öppna går till saken');
 // tryck = kapseln fälls ut med information och knappar; silen går att kvittera (Henrik 4/12)
 await r(`(ACT.nav('oversikt'),1)`);await h.idle(800);const rob=pg.locator('.sido-liv .sido-o').first();await rob.click();await h.idle(700);
 const q=await r(`document.querySelector('.sido-q')?.innerText.replace(/\\s+/g,' ')||''`);console.log('panel',q);assert.match(q,/Silen rengjord/,'silen kan kvitteras i panelen');
 await pg.locator('.sido-q button',{hasText:'Silen rengjord'}).click();await h.idle(900);assert.equal(await r(`!!document.querySelector('.sido-q')`),false,'panelen stängs efter val');
 assert.equal(await r(`haDockLage(haData().apparater.find(a=>a.typ==='robot')).sil`),false,'silen kvitterad');
 await rob.click();await h.idle(600);await r(`(ACT.sidoQx(),1)`);await h.idle(500);assert.equal(await r(`!!document.querySelector('.sido-q')`),false,'✕ stänger')};
