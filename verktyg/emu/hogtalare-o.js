// Högtalaren i väggens ö (Henrik 10/12): högtalarikon med pulserande ljudvågor i kapseln och i panelen, inte en tom cirkel.
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/hogtalare-o.js  (även telefon utan wall)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),vagg=/"wall":"1"/.test(process.env.LS||'');
 await r(`(haData().apparater.forEach(a=>a.st='charging'),haData().media.forEach(m=>m.st=m.id==='media_player.stor'?'playing':'off'),haData().media[0].titel='Mix Megapol',haData().media[0].artist='',S.view='oversikt',render(),1)`);await h.idle(1500);
 if(!vagg){const n=await pg.locator('#navx .nx-spk').count();console.log('ö telefon',n);await h.shot('hogtalare-o-tel');return}
 const o=pg.locator('.nav.sido .sido-o:has(.nx-spk)');assert.equal(await o.count(),1,'Högtalaren i kapseln');
 const sz=await o.locator('.nx-spk').evaluate(e=>{const b=e.getBoundingClientRect();return Math.round(b.width)+'x'+Math.round(b.height)});console.log('ikon',sz);assert.ok(!sz.startsWith('0'),'Ikonen syns');
 await o.click();await h.idle(900);assert.equal(await pg.locator('.sido-q .nx-spk').count(),1,'Högtalaren i panelen');
 const an=await pg.locator('.sido-q .nx-spk b').first().evaluate(e=>getComputedStyle(e).animationName);console.log('animation',an);assert.equal(an,'nxVag','Vågorna pulserar');
 await h.shot('hogtalare-o-panel');
};
