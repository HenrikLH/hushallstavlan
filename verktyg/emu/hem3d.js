// Hemmet i 3D (utvecklarläge): renderad bild + enhetsprickar. LS='{"haDemo":"1","dev":"1"}' node verktyg/emu/run.js verktyg/emu/hem3d.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await h.idle(1500);for(let i=0;i<3&&await pg.evaluate(()=>document.body.dataset.view)!=='hemmet';i++){await h.act('#nav [data-act="nav"][data-id="hemmet"]');await h.idle(900)}
 await pg.evaluate(()=>window.__d('(ACT.nav("hem3d"),1)'));await h.idle(1500);
 const im=pg.locator('main .h3b-vw.on .h3b-b');assert.equal(await im.count(),1,'Bilden finns');
 await h.idle(800);assert.ok(await im.evaluate(e=>e.complete&&e.naturalWidth>500),'Bilden laddad');
 await pg.evaluate(()=>{window.__im=document.querySelector('.h3b-st');window.__d('(render(),1)')});await h.idle(400);
 assert.ok(await pg.evaluate(()=>document.querySelector('.h3b-st')===window.__im),'Bilderna ritas inte om vid omritning');
 if(!await pg.locator('main .h3b.kv').count()){await pg.locator('main [data-act="h3bKvall"]').click();await h.idle(600)}
 assert.equal(await pg.locator('main .h3b-vw.on .h3b-l').count(),12,'Tolv lamplager i kvällsläge');
 assert.ok(await pg.evaluate(()=>[...document.querySelectorAll('.h3b-vw.on .h3b-l')].some(n=>+n.style.opacity>0)),'Tänd lampa ger ljuslager');
 await h.idle(700);await h.shot('hem3d-1');
 await pg.locator('main [data-act="h3bKvall"]').click();await h.idle(500);
 await h.idle(500);assert.match(await pg.locator('main .h3b-vw.on .h3b-b').getAttribute('src'),/natt|dag/,'Dag/kväll växlar');
 const lp=pg.locator('main .h3b-p[aria-label="Golvlampa"]');assert.equal(await lp.count(),1,'Golvlampa finns');
 const on0=await lp.evaluate(e=>e.classList.contains('on'));await lp.click();await h.idle(700);
 assert.notEqual(await pg.locator('main .h3b-p[aria-label="Golvlampa"]').evaluate(e=>e.classList.contains('on')),on0,'Tryck växlar lampan');
 const bb=await pg.locator('main .h3b-p[aria-label="Golvlampa"]').boundingBox();await pg.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await pg.mouse.down();await h.idle(800);await pg.mouse.up();await h.idle(600);
 assert.equal(await pg.evaluate(()=>window.__d('S.sheet')),'haLampa','Håll in öppnar kortet');await pg.evaluate(()=>window.__d('(closeSheets(),render(),1)'));await h.idle(400);
 const k0=await pg.evaluate(()=>window.__d('h3bK()')),cb=await pg.locator('main .h3b').boundingBox();
 await pg.mouse.move(cb.x+cb.width*.08,cb.y+cb.height*.9);await pg.mouse.down();await pg.mouse.move(cb.x+cb.width*.08+170,cb.y+cb.height*.9,{steps:10});await pg.mouse.up();await h.idle(700);
 assert.notEqual(await pg.evaluate(()=>window.__d('h3bK()')),k0,'Dra vrider vyn');
 assert.equal(await pg.locator('main .h3b-vw.on').count(),1,'En vy visas');
 await h.shot('hem3d-vriden');
 await pg.mouse.move(cb.x+cb.width/2,cb.y+cb.height/2);await pg.mouse.wheel(0,-600);await h.idle(500);
 assert.ok(await pg.evaluate(()=>+getComputedStyle(document.querySelector('.h3b')).getPropertyValue('--z'))>1.5,'Zoom');
 await pg.locator('main [data-act="h3bNoll"]').click();await h.idle(500);
 assert.equal(await pg.evaluate(()=>window.__d('h3bK()')),0,'Återställ vy');
 await pg.locator('main [data-act="h3dFlytta"]').click();await h.idle(400);
 assert.ok(await pg.locator('main .h3b-c').count()>=5,'Svepmeny med enheter');
 const n0=await pg.locator('main .h3b-p').count(),ib=await pg.locator('main .h3b').boundingBox();await pg.mouse.click(ib.x+ib.width*.3,ib.y+ib.height*.2);await h.idle(700);
 assert.equal(await pg.locator('main .h3b-p').count(),n0+1,'Tryck i bilden placerar vald enhet');
 await h.shot('hem3d-flytta');
 await pg.locator('main [data-act="h3bTaBort"]').first().click().catch(()=>{});await h.idle(400);
 const nc=await pg.locator('main .h3b-c').count();await pg.locator('main [data-act="h3bDolj"]').first().click();await h.idle(600);
 assert.equal(await pg.locator('main .h3b-c').count(),nc-1,'Dölj tar bort enheten');
 await pg.locator('main [data-act="h3bVisa"]').first().click();await h.idle(600);
 assert.equal(await pg.locator('main .h3b-c').count(),nc,'Visa igen');
 if(!await pg.locator('main .h3b-p').count()){await pg.locator('main [data-act="h3dSatt"]').first().click();await h.idle(600)}
 const p=pg.locator('main .h3b-p').first(),id=await p.getAttribute('data-id'),pb=await p.boundingBox();
 await pg.mouse.move(pb.x+pb.width/2,pb.y+20);await pg.mouse.down();await pg.mouse.move(pb.x+pb.width/2+40,pb.y+60,{steps:6});await pg.mouse.up();await h.idle(600);
 const q=await pg.evaluate(i=>window.__d('JSON.stringify((h3dGet().q||{})["'+i+'"]||null)'),id);
 assert.notEqual(q,'null','Platsen sparad');
 await pg.locator('main [data-act="h3dFlytta"]').click();await h.idle(400);
 await h.shot('hem3d-2');
 // fri rotation: mellan två vyer blandas båda
 await pg.evaluate(()=>window.__d('(S.h3A=H3A0+7.5,h3bVisa(),h3bPinnar(),1)'));await h.idle(300);
 assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('.h3b-vw')].map(v=>+v.style.opacity).filter(o=>o>0).sort()),[.5,1],'Mellan två vyer blandas båda');
 await pg.evaluate(()=>window.__d('(S.h3A=H3A0,h3bVisa(),h3bPinnar(),1)'));
 // dubbeltryck
 await pg.locator('main [data-act="h3bNoll"]').click({timeout:1500}).catch(()=>{});await pg.evaluate(()=>window.__d('(S.h3A=H3A0,S.h3Z=H3Z0,S.h3X=0,S.h3Y=0,render(),1)'));await h.idle(500);
 {const bx=await pg.locator('main .h3b').boundingBox(),x=bx.x+bx.width*.3,y=bx.y+bx.height*.8;await pg.mouse.click(x,y);await pg.waitForTimeout(90);await pg.mouse.click(x,y);await h.idle(400);assert.ok(await pg.evaluate(()=>window.__d('S.h3Z'))>1.7,'Dubbeltryck zoomar in');await pg.mouse.click(x,y);await pg.waitForTimeout(90);await pg.mouse.click(x,y);await h.idle(400);assert.ok(await pg.evaluate(()=>window.__d('S.h3Z'))<1.5,'Dubbeltryck zoomar ut')}
 {const pn=pg.locator('main .h3b-p[aria-label="Golvlampa"]'),on0=await pn.evaluate(e=>e.classList.contains('on')),bx=await pn.boundingBox(),x=bx.x+bx.width-3,y=bx.y+bx.height/2;await pg.evaluate(()=>window.__d('(S.h3Z=H3Z0,S.h3X=0,S.h3Y=0,h3bXf(),1)'));await h.idle(300);
  await pg.mouse.click(x,y);await pg.waitForTimeout(90);await pg.mouse.click(x,y);await h.idle(900);
  assert.ok(await pg.evaluate(()=>window.__d('S.h3Z'))>1.7,'Dubbeltryck på en knapps kant zoomar');
  assert.equal(await pg.locator('main .h3b-p[aria-label="Golvlampa"]').evaluate(e=>e.classList.contains('on')),on0,'Dubbeltrycket lämnar lampan som den var');
  await pg.evaluate(()=>window.__d('(S.h3Z=H3Z0,S.h3X=0,S.h3Y=0,h3bXf(),1)'));await h.idle(300)}
 // klunga: fyra lampor på samma plats slås ihop till en siffra, öppnas till en ring, löses upp vid zoom
 await pg.evaluate(()=>window.__d("(()=>{const L=h3bEnh().E.filter(e=>e.lamp).slice(0,4);const q=Object.assign({},h3dGet().q||{});L.forEach((e,i)=>q[e.id]=[.2+(i%2)*.047,.4+(i>>1)*.047]);h3dSet({q});S.h3Z=H3Z0;S.h3X=0;S.h3Y=0;render();return 1})()"));await h.idle(900);
 const n=await pg.evaluate(()=>window.__d('h3bEnh().E.filter(e=>e.lamp).length'));
 if(n>=3){assert.equal(await pg.locator('main .h3b-k').count(),1,'En klunga-knapp');
 await pg.locator('main .h3b-k').click();await h.idle(500);assert.ok(await pg.locator('main .h3b-p.kl-o').count()>=3,'Klungan öppnas till en ring');await h.shot('hem3d-klunga');
 await pg.locator('main .h3b-k').click();await h.idle(300);assert.equal(await pg.locator('main .h3b-p.kl-o').count(),0,'Klungan stängs');
 await pg.evaluate(()=>window.__d('(S.h3Z=3.5,h3bXf(),1)'));await h.idle(400);assert.equal(await pg.locator('main .h3b-k').count(),0,'Zoom löser upp klungan')}
 {const r=await pg.evaluate(()=>window.__d("(()=>{const q=Object.assign({},h3dGet().q||{});h3bEnh().E.filter(e=>e.lamp).slice(0,3).forEach((e,i)=>q[e.id]=[.02+i*.48,.03+i*.47]);h3dSet({q});S.h3Z=H3Z0;S.h3X=0;S.h3Y=0;render();return 1})()"));await h.idle(700);
 for(let k=0;k<24;k++){await pg.evaluate(k=>window.__d('(S.h3A=H3A0+'+k*15+',h3bVisa(),h3bPinnar(),1)'),k);const o=await pg.evaluate(()=>{const c=document.querySelector('.h3b').getBoundingClientRect();return [...document.querySelectorAll('.h3b-lag .h3b-p')].filter(p=>!p.classList.contains('kl-h')).map(p=>{const b=p.getBoundingClientRect();return b.left+b.width/2<c.left||b.left+b.width/2>c.right||b.top+b.height/2<c.top||b.top+b.height/2>c.bottom}).filter(Boolean).length});assert.equal(o,0,'Ikoner utanför kartan vid vinkel '+k*15)}}
 {const sig=()=>pg.evaluate(()=>[...document.querySelectorAll('.h3b-lag .h3b-p,.h3b-lag .h3b-k')].filter(p=>!p.classList.contains('kl-h')).map(p=>p.className.split(' ')[0]+(p.dataset.id||'')+p.style.left+p.style.top).sort().join(','));
 await pg.evaluate(()=>window.__d('(S.h3A=H3A0+40,S.h3Z=undefined,delete S.h3X,delete S.h3Y,render(),1)'));await h.idle(600);const s0=await sig();
 for(let i=0;i<5;i++){await pg.evaluate(()=>window.__d('(render(),1)'));await h.idle(400);assert.equal(await sig(),s0,'Ikonerna ändras vid omritning')}}
 {const n0=await pg.locator('main .h3b-p').count();await pg.evaluate(()=>window.__d('(HA.demo.lampor.shift(),render(),1)'));await h.idle(500);assert.equal(await pg.locator('main .h3b-p').count(),n0,'Lampa som tillfälligt saknas ligger kvar på kartan')}
 {await pg.evaluate(()=>window.__d('(S.h3Z=H3Z0,S.h3X=0,S.h3Y=0,render(),1)'));await h.idle(600);let ant=0,sist=null;for(let a=0;a<=360;a+=1){const k=await pg.evaluate(a=>window.__d('(S.h3A=H3A0+'+a+',h3bVisa(),h3bPinnar(),[...document.querySelectorAll(\'.h3b-lag .h3b-p\')].map(p=>p.classList.contains(\'kl-h\')?1:0).join(\'\'))'),a);if(sist!==null&&k!==sist)ant++;sist=k}assert.ok(ant<=24,'Ikonerna växlar för ofta vid vridning: '+ant)}
 {await pg.evaluate(()=>window.__d('(S.h3Z=H3Z0,S.h3X=0,S.h3Y=0,render(),1)'));await h.idle(600);await pg.addStyleTag({content:'.h3b-vw{background:#f0f!important}.h3b-vw img{visibility:hidden!important}'});for(const a of [3.5,7.5,10]){await pg.evaluate(a=>window.__d('(S.h3A=H3A0+'+a+',h3bVisa(),h3bPinnar(),1)'),a);await pg.evaluate(()=>{document.querySelectorAll('.h3b-vw').forEach(v=>{if(v.style.display!=='none')v.style.opacity=1})});const b=await pg.evaluate(()=>{const p=document.querySelector('.h3b-lag .h3b-p:not(.kl-h)');const r=p.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});const png=(await pg.screenshot({clip:{x:b[0]-2,y:b[1]-2,width:4,height:4}})).toString('base64');const px=await pg.evaluate(async d=>{const im=await createImageBitmap(await (await fetch('data:image/png;base64,'+d)).blob());const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.drawImage(im,0,0,4,4);return[...x.getImageData(1,1,1,1).data]},png);assert.ok(!(px[0]>240&&px[1]<15&&px[2]>240),'Ikon täckt av kartbild vid vinkel '+a)}}
 assert.doesNotMatch(await pg.locator('main').innerHTML(),/undefined|NaN/,'Inget odefinierat');
};
