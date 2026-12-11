// Volymreglage i väggens ö (Henrik 11/12): dra i stapeln i öns kort = volym; Smart hem-rutan visar inga mediaknappar när ön är på.
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/o-volym.js  (OVOL=b för lodrät)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),b=process.env.OVOL==='b';
 await r(`(${b?"lsSet('ovol','b'),":''}haData().apparater.forEach(a=>a.st='charging'),haData().media.forEach(m=>{m.st=m.id==='media_player.stor'?'playing':'off';m.vol=40}),haData().media[0].titel='Tomten, jag vill ha en riktig jul',haData().media[0].artist='Judit',S.view='oversikt',render(),1)`);await h.idle(1500);
 assert.equal(await pg.locator('.ot-hus .ot-med').count(),0,'Inga mediaknappar i Smart hem');
 await pg.locator('.nav.sido .sido-o:has(.nx-spk)').click();await h.idle(900);
 const s=pg.locator('.sido-q .sido-vol');assert.equal(await s.count(),1,'Volymreglage i ön');
 const bb=await s.boundingBox();console.log('reglage',Math.round(bb.width)+'x'+Math.round(bb.height));
 await h.shot('o-volym-'+(b?'b':'a'));
 let sent=[];await pg.exposeFunction('__ut',x=>sent.push(x)).catch(()=>{});
 await r(`(window.__hs=hamMedSend,hamMedSend=x=>{window.__ut(JSON.stringify(x))},1)`);
 const x=b?bb.x+bb.width/2:bb.x+bb.width*0.75,y=b?bb.y+bb.height*0.25:bb.y+bb.height/2;
 await pg.mouse.move(b?x:bb.x+10,b?bb.y+bb.height-10:y);await pg.mouse.down();await pg.mouse.move(x,y,{steps:6});await pg.mouse.up();await h.idle(800);
 const p=await s.locator('.ham-pct').textContent();console.log('procent',p,sent);assert.equal(await pg.locator('.sido-q').count(),1,'Kortet står kvar');
 assert.ok(sent.some(z=>/"vol":75/.test(z)),'Volym 75 skickas');
 await h.shot('o-volym-'+(b?'b':'a')+'-dragen');
};
