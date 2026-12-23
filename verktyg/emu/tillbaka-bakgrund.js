// Bakgrunden får inte blinka när man backar (Henrik 23/12): lagret som glider ut, och sidan som sveps, ska ha exakt sidans bakgrund,
// och texten får inte hoppa när sidan flyttas till lagret. Jämför bildpunkter i kanten och rubrikernas läge.
// THEME=dark, LS='{"ovny":"h","glas":"1"}', LS='{"ovny":"h","aerial":"1"}'
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s);const c=async s=>{await pg.locator(s).first().click();await h.idle(150)};
 const H=await pg.evaluate(()=>innerHeight),ys=[4,60,150,260,330,Math.round(H*.55),H-110];
 // bildpunkter i en kolumn (ovanför menyn, vars skugga inte hör till sidan), läst ur en skärmbild
 const kol=async x=>{const b=(await pg.screenshot({scale:'css'})).toString('base64');return pg.evaluate(async([b,x,ys])=>{const i=new Image();i.src='data:image/png;base64,'+b;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const g=k.getContext('2d');g.drawImage(i,0,0);return ys.map(y=>[...g.getImageData(x,y,1,1).data].slice(0,3))},[b,x,ys])};
 const diff=(a,b)=>Math.max(...a.flatMap((p,i)=>p.map((v,j)=>Math.abs(v-b[i][j]))));
 const rubr=s=>pg.evaluate(s=>[...document.querySelectorAll(s+' :is(.lt,.sh,.foot,.kh-r,.val)')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),q=getComputedStyle(e);return[e.textContent.slice(0,20),Math.round(r.left+parseFloat(q.paddingLeft)),Math.round(r.top),q.fontSize]}),s);
 await c('[data-act="nav"][data-id="hemmet"]');await h.idle(500);await c('.hem-kort button[data-id="ekonomi"]');await h.idle(600);
 if(await pg.locator('.pin').count())for(const k of '1912')await c('[data-act="pin"][data-id="'+k+'"]');
 await h.idle(800);
 const over=async()=>{await pg.locator('.ek-r[data-id="over"]').click();await h.idle(1000);assert.equal(await rd('S.ekoSida'),'over')};
 await over();const fore=await kol(3),r0=await rubr('#main');
 // 1. Tillbaka-knappen, stannad i första bildrutan
 await pg.evaluate(()=>{document.querySelector('#main .back').click();return new Promise(r=>{const t=()=>{const l=document.querySelector('.u5-lager');if(!l)return requestAnimationFrame(t);const a=window.__an=document.getAnimations().filter(x=>x.effect.getTiming().duration===420);a.forEach(x=>{x.pause();x.currentTime=0});r()};t()})});
 await pg.waitForTimeout(80);const k1=await kol(3),d1=diff(fore,k1),r1=await rubr('.u5-lager');await h.shot('bak-knapp');
 console.log('KNAPP skillnad',d1,JSON.stringify(ys.map((y,i)=>[y,diff([fore[i]],[k1[i]])])));assert.deepEqual(r1,r0,'texten hoppar i lagret');
 await pg.evaluate(()=>window.__an.forEach(a=>a.play()));await h.idle(700);assert.equal(await pg.locator('.u5-lager').count(),0);
 // 2. Svep från kanten, även när sidan är rullad
 const cdp=await pg.context().newCDPSession(pg);const T=(type,q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]});
 await over();await pg.evaluate(()=>scrollTo(0,180));await h.idle(400);const f2=await kol(3);
 await T('touchStart',{x:10,y:400});for(let i=1;i<=8;i++){await T('touchMove',{x:10+i*20,y:400});await pg.waitForTimeout(16)}
 const dx=await pg.evaluate(()=>Math.round(document.getElementById('main').getBoundingClientRect().left));
 const d2=diff(f2.slice(0,5),(await kol(dx+3)).slice(0,5));await h.shot('bak-svep');console.log('SVEP skillnad',d2,'dx',dx);
 for(let i=9;i<=14;i++){await T('touchMove',{x:10+i*20,y:400});await pg.waitForTimeout(16)}await T('touchEnd');await h.idle(900);
 assert.equal(await rd('S.ekoSida'),null);assert.equal(await pg.locator('.u5-lager,.u5-bak').count(),0,'lager ligger kvar');
 assert.ok(d1<=3,'bakgrunden blinkar vid Tillbaka: '+d1);assert.ok(d2<=3,'bakgrunden blinkar vid svep: '+d2);console.log('PASS bakgrund')};
