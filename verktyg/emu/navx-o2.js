// Ön runda 3: håll in = snabbval, tid på dygnet efter prioritet, matlagningssteg, inställningar för vad som visas, klickljud.
// Kör: NOW=2026-10-18T07:30 LS='{"haDemo":"1","ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/navx-o2.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 const txt=()=>r(`(document.querySelector('#navx .nx-o .nx-in:not(.nx-gl) .nx-otop b')||{}).textContent||''`);
 const hall=async()=>{const b=await pg.locator('#navx .nx-otop').boundingBox();await pg.mouse.move(b.x+b.width/2,b.y+b.height/2);await pg.mouse.down();await pg.waitForTimeout(650);await pg.mouse.up();await h.idle(900)};
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1200);
 // stäng av apparater och musik: då ska tid på dygnet (morgon) synas
 await r(`(lsSet('nxAv','app,mus'),render(),1)`);await h.idle(900);const m=await txt();console.log('morgon',m,await r(`NX.ck`));
 const liv=await r(`navxLiv(navxStatus(),'oversikt').map(x=>x.k+':'+x.pr).join(' ')`);console.log('lista',liv);
 // timer går före morgonen
 await r(`(S.timers.push({k:'t1',label:'Äggen',end:Date.now()+5*60000,dur:8*60000,ring:false,rid:''}),render(),1)`);await h.idle(1000);assert.equal(await txt(),'Äggen','timer före morgon');
 // håll in = snabbval
 await hall();assert.equal(await r(`NX.q`),'tmt1','snabbval öppet');assert.equal(await r(`document.querySelectorAll('#navx .nx-q button').length`),3);await h.shot('navx-q-timer');
 const fore=await r(`S.timers[0].end`);await pg.locator('#navx .nx-q button',{hasText:'+1 min'}).click();await h.idle(700);
 assert.ok(await r(`S.timers[0].end`)-fore>=59000,'+1 min');assert.equal(await r(`NX.q`),null,'snabbval stängt');
 await hall();await pg.locator('#navx .nx-q button',{hasText:'Stopp'}).click();await h.idle(800);assert.equal(await r('S.timers.length'),0,'stopp');
 // dammsugaren på igen: snabbval Pausa
 await r(`(lsSet('nxAv',null),(()=>{const x=haData().apparater.find(a=>a.typ==='robot');x.st='cleaning';x.pct=30})(),render(),1)`);await h.idle(1000);
 const kk=await r(`NX.ck`);console.log('överst',kk,await txt());
 if(/^ha/.test(kk)){await hall();await h.shot('navx-q-robot');await pg.locator('#navx .nx-q button',{hasText:'Pausa'}).click();await h.idle(900);assert.equal(await r(`haData().apparater.find(a=>a.typ==='robot').st`),'paused','pausad')}
 // matlagning: stäng kokläget mitt i, steget visas och Nästa steg går framåt
 const rid=await r(`(D().recipes.find(x=>(stegFor(x)||[]).length>3)||recipeById('insp-bonpaella')).id`);
 await r(`(ACT.cook('${rid}'),S.cook.step=1,S.step['${rid}']=1,ACT.cookClose(),1)`);await h.idle(900);
 assert.ok(await r(`navxLiv(navxStatus(),'oversikt').some(x=>x.g==='kok')`),'kokstegen finns');
 await r(`(lsSet('nxAv','app,mus,tm'),NX.i=0,render(),1)`);await h.idle(900);console.log('kok',await txt(),await r(`(document.querySelector('#navx .nx-otop small')||{}).textContent`));
 await hall();await h.shot('navx-q-kok');await pg.locator('#navx .nx-q button',{hasText:'Nästa steg'}).click();await h.idle(700);assert.equal(await r(`S.step['${rid}']`),2,'nästa steg');
 // inställningar: brytarna finns
 await r(`(lsSet('nxAv',null),ACT.settings&&ACT.settings(),1)`);await h.idle(1200);
 const n=await r(`document.querySelectorAll('[data-act="nxVis"]').length`);console.log('brytare',n);assert.equal(n,8,'brytare i inställningar');
 await r(`(ACT.nxVis('kal'),1)`);await h.idle(500);assert.equal(await r(`lsGet('nxAv')`),'kal');
 console.log('navx-o2 ok')};
