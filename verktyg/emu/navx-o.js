// Levande knappen som Dynamic Island (navx=o): live-status, fjädrande form, svep, bubbla och larm.
// Kör: LS='{"haDemo":"1","ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/navx-o.js   (THEME=dark för mörkt)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 const txt=()=>r(`(document.querySelector('#navx .nx-o .nx-in:not(.nx-gl) b')||{}).textContent||''`);
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1200);
 assert.equal(await r(`!!document.querySelector('#navx .nx-wrap .nx-o .nx-otop')`),true,'ön finns');
 console.log('ö1',await txt(),await r(`Math.round(document.querySelector('#navx .nx-o').getBoundingClientRect().width)`));
 await h.shot('navx-o-1-vila');
 // timer + dammsugaren igång: timern i ön, dammsugaren som bubbla
 await r(`(S.timers.push({k:'t1',label:'Pastan',end:Date.now()+7*60000+12000,dur:10*60000,ring:false,rid:''}),(()=>{const x=haData().apparater.find(a=>a.typ==="robot");x.st="cleaning";x.pct=42})(),render(),1)`);
 await pg.waitForTimeout(80);const an=await r(`document.querySelector('#navx .nx-o').getAnimations().length+document.querySelectorAll('#navx .nx-in').length*0`);console.log('animationer under byte',an);
 await h.idle(1400);assert.equal(await txt(),'Pastan','timern visas först');assert.equal(await r(`!!document.querySelector('#navx .nx-bub .ring')`),true,'dammsugaren som bubbla med ring');
 assert.match(await r(`document.querySelector('#navx [data-nxend]').textContent`),/^7:\d\d$/,'nedräkning');
 assert.equal(await r(`getComputedStyle(document.getElementById('timers')).display`),'none','hörntimern dold');
 await h.shot('navx-o-2-timer-robot');
 // svep åt vänster = nästa sak
 const b=await pg.locator('#navx .nx-o').boundingBox();const cx=b.x+b.width/2,cy=b.y+b.height/2;
 await pg.mouse.move(cx,cy);await pg.mouse.down();for(let i=1;i<=8;i++){await pg.mouse.move(cx-i*10,cy);await pg.waitForTimeout(16)}await pg.mouse.up();await h.idle(900);
 const t2=await txt();console.log('efter svep',t2);assert.notEqual(t2,'Pastan','svep byter');assert.equal(await r('NX.o'),false,'svep öppnar inte');
 // tryck = fäll ut
 await pg.locator('#navx .nx-otop').click();await pg.waitForTimeout(120);
 const mid=await r(`Math.round(document.querySelector('#navx .nx-o').getBoundingClientRect().height)`);await h.idle(1200);const full=await r(`Math.round(document.querySelector('#navx .nx-o').getBoundingClientRect().height)`);
 console.log('höjd mitt i',mid,'klar',full);assert.ok(mid<full,'ön växer med animation');
 assert.ok(await r(`document.querySelectorAll('#navx .nx-lr').length`)>=2,'pågående rader');assert.equal(await r(`document.querySelectorAll('#navx .nx-og button').length`),9);assert.equal(await r(`document.querySelectorAll('#navx .nx-og .nx-gh').length`),2,'grupper');
 await h.shot('navx-o-3-utfalld');
 await pg.locator('#navx .nx-og button[data-id="uppgifter"]').click();await h.idle(1200);assert.equal(await r('S.view'),'uppgifter');assert.equal(await r('NX.o'),false);
 assert.equal(await r(`document.querySelectorAll('#navx .nx-dim').length`),0,'dimman borta');
 // Ekonomi och Födelsedagar i ön, inte i Hemmet
 await pg.locator('#navx .nx-otop').click();await h.idle(900);await pg.locator('#navx .nx-og button[data-id="ekonomi"]').click();await h.idle(1200);assert.equal(await r('S.view'),'ekonomi');
 assert.match(await r(`(document.querySelector('main .rcp-top .back')||{}).textContent||''`),/Översikt/,'tillbaka till Översikt');
 await r(`(S.view='hemmet',render(),1)`);await h.idle(900);assert.equal(await r(`!!document.querySelector('main .hem-kort')`),false,'Hemmet utan Ekonomi/Födelsedagar');
 await pg.locator('#navx .nx-otop').click();await h.idle(1200);assert.equal(await r(`!!document.querySelector('#navx .nx-og [aria-current][data-id="hemmet"]')`),true,'du är här');await h.shot('navx-o-5-hemmet');await pg.locator('#navx .nx-dim').click({position:{x:20,y:60}});await h.idle(800);
 // svep upp öppnar, svep ned stänger
 const b2=await pg.locator('#navx .nx-o').boundingBox();const x2=b2.x+b2.width/2,y2=b2.y+b2.height/2;
 await pg.mouse.move(x2,y2);await pg.mouse.down();for(let i=1;i<=6;i++){await pg.mouse.move(x2,y2-i*10);await pg.waitForTimeout(16)}await pg.mouse.up();await h.idle(900);assert.equal(await r('NX.o'),true,'svep upp');
 const g=await pg.locator('#navx .nx-grab').boundingBox();await pg.mouse.move(g.x+g.width/2,g.y+2);await pg.mouse.down();for(let i=1;i<=6;i++){await pg.mouse.move(g.x+g.width/2,g.y+2+i*12);await pg.waitForTimeout(16)}await pg.mouse.up();await h.idle(900);assert.equal(await r('NX.o'),false,'svep ned');
 // timern ringer: larm, tryck stänger
 await r(`(S.timers[0].end=Date.now()-500,1)`);await pg.waitForTimeout(1600);await h.idle(400);
 assert.equal(await r(`!!document.querySelector('#navx .nx-o.larm')`),true,'larm');console.log('larm',await txt());await h.shot('navx-o-4-larm');
 await pg.locator('#navx .nx-otop').click();await h.idle(800);assert.equal(await r('S.timers.length'),0,'timern stängd');
 // andra lägen påverkas inte
 await r(`(ACT.navx('kort'),1)`);await h.idle(800);assert.equal(await r(`!!document.querySelector('#navx .nx-wrap')`),false);await r(`(ACT.navx('o'),1)`);await h.idle(800);assert.equal(await r(`!!document.querySelector('#navx .nx-wrap')`),true);
 console.log('navx-o ok')};
