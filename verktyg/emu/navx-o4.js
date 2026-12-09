// Ön runda 4 (Henrik 29/11): bubblan pekar aldrig dit du redan är (då Översikt), sidan scrollar inte bakom öppen ö,
// Översikt sist i rutnätet, Mat och Enheter, ingen avklippt text. Gäller telefonen; väggens Dynamic Island är ringar i menyspalten sedan 4/12 (vagg-o-spalt.js).
// Kör: LS='{"haDemo":"1","ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/navx-o4.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),vagg=await r('!!S.wall');if(vagg){console.log('väggen: se vagg-o-spalt.js');return}
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1000);
 assert.equal(await r(`!!document.querySelector('#navx .nx-otop')`),true,'ön finns');
 if(vagg)assert.equal(await r(`getComputedStyle(document.getElementById('nav')).display`),'none','menyraden dold på väggen');
 // händelse om 30 min + timer: händelsen blir bubbla på Översikt
 await r(`(()=>{const d=new Date(Date.now()+30*6e4);D().events.push({title:'Tandläkare',date:today(),time:pad(d.getHours())+':'+pad(d.getMinutes())});haData().apparater.forEach(a=>{a.st=a.typ==="robot"?"charging":"off"});haData().media=[];S.timers.push({k:"t1",label:"Pastan",end:Date.now()+7*6e4,dur:6e5,ring:false,rid:""});render();return 1})()`);await h.idle(1200);
 const bub=()=>r(`(()=>{const b=document.querySelector('#navx .nx-bub:not(.nx-av)');return b?b.dataset.act+':'+b.dataset.id:''})()`);
 console.log('bubbla på Översikt',await bub());assert.equal(await bub(),'nav:kalender','händelsen som bubbla');
 await pg.locator('#navx .nx-bub').click();await h.idle(1200);assert.equal(await r('S.view'),'kalender');
 assert.equal(await bub(),'navxGa:oversikt','i Kalender pekar bubblan mot Översikt');await h.shot('navx4-1-kalender-bubbla');
 await pg.locator('#navx .nx-bub').click();await h.idle(1200);assert.equal(await r('S.view'),'oversikt','bubblan tar dig hem');
 // Henrik 30/11: utanför Översikt leder bubblan alltid hem, även när något annat är igång
 for(const v of ['mat','stad','ekonomi']){await r(`(ACT.nav('${v}'),1)`);await h.idle(900);assert.equal(await bub(),'navxGa:oversikt','i '+v+' pekar bubblan mot Översikt')}
 await r(`(ACT.nav('oversikt'),1)`);await h.idle(900);assert.notEqual(await bub(),'navxGa:oversikt','på Översikt pekar bubblan på nästa sak');
 // öppna: Översikt sist, Mat och Lampor, inget klipps
 await r(`(window.scrollTo(0,200),1)`);await h.idle(300);const y0=await r('Math.round(scrollY)');
 await pg.locator('#navx .nx-otop').click();await h.idle(1400);
 const ord=await r(`[...document.querySelectorAll('#navx .nx-og button')].map(b=>b.querySelector('b').textContent).join(',')`);console.log('rutnät',ord);
 assert.match(ord,/^Att göra,Städ,Mat,Inköp,Kalender,Födelsedagar,Enheter,Ekonomi,Översikt/,'ordning och namn');
 const klipp=await r(`[...document.querySelectorAll('#navx .nx-o.ut b,#navx .nx-o.ut small')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)`);assert.deepEqual(klipp,[],'ingen text klipps');
 const hem=await r(`(()=>{const a=document.querySelector('#navx .nx-og .nx-hem').getBoundingClientRect();return [Math.round(a.bottom),innerHeight]})()`);console.log('Översikt nederkant',hem);assert.ok(hem[1]-hem[0]<130,'Översikt nära nederkanten');
 // sidan bakom står still
 const b=await pg.locator('#navx .nx-dim').boundingBox();await pg.mouse.move(b.x+30,b.y+40);await pg.mouse.wheel(0,600);await pg.waitForTimeout(400);
 const og=await pg.locator('#navx .nx-og').boundingBox();await pg.mouse.move(og.x+20,og.y+20);await pg.mouse.wheel(0,600);await pg.waitForTimeout(400);
 assert.equal(await r('Math.round(scrollY)'),y0,'sidan scrollar inte bakom ön');
 await h.shot('navx4-2-oppen');
 if(vagg){assert.equal(await r(`!!document.querySelector('#navx .nx-og [data-act="settings"]')`),true,'Inställningar i ön på väggen');
  const w=await r(`Math.round(document.querySelector('#navx .nx-o').getBoundingClientRect().width)`);assert.ok(w<=860,'bladet inte för brett: '+w)}
 await pg.locator('#navx .nx-og button[data-id="hemmet"]').click();await h.idle(1200);
 assert.match(await r(`document.querySelector('main header.head h1, main .head h1')?.textContent||''`),/Enheter/,'Enheter i rubriken');
 assert.equal(await r(`document.documentElement.classList.contains('nx-ut')`),false,'låset släppt');
};
