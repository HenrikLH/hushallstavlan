// Väggens Dynamic Island (Henrik 4/12 valde A): menyn till vänster sköter navigeringen, det som är igång ligger som ringar
// i en egen svart kapsel längst ner i spalten. Ingen svävande ö. Tryck på en ring öppnar samma som öns punkt.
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
 await r(`(S.view='kalender',render(),1)`);await h.idle(800);await pg.locator('.sido-liv .sido-o').first().click();await h.idle(900);console.log('tryck →',await r('S.view'));
 assert.notEqual(await r('S.view'),'kalender','ringen öppnar sin sak')
 // håll in = snabbval bredvid spalten; ett val stänger det
 await r(`(ACT.nav('oversikt'),1)`);await h.idle(800);const id=await r(`document.querySelector('.sido-liv .sido-o[data-hold-lift]').dataset.id`);
 await r(`(ACT.sidoQ(${JSON.stringify(id)}),1)`);await h.idle(400);const q=await r(`document.querySelector('.sido-q')?.innerText.replace(/\\s+/g,' ')||''`);console.log('snabbval',q);assert.ok(q.length>0,'snabbvalet visas');
 await pg.locator('.sido-q button').last().click();await h.idle(800);assert.equal(await r(`!!document.querySelector('.sido-q')`),false,'snabbvalet stängs efter val')};
