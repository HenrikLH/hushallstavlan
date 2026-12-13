// Ön visar en TV med ljudsymbol när TV:n (Chromecast) spelar och en högtalare när en högtalare spelar (Henrik 13/12).
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/o-tv.js
// LS='{"navx":"o","haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/o-tv.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await r(`(haData().apparater.forEach(a=>a.st='charging'),haData().media.push({id:'media_player.chromecast_hd',n:'Chromecast HD',hn:'Chromecast HD',st:'playing',vol:30,app:'YouTube',titel:'Fireplace 4K'}),haData().media.forEach(m=>{if(m.id!=='media_player.chromecast_hd')m.st='off'}),S.view='oversikt',render(),1)`);await h.idle(1500);
 assert.ok(await pg.locator('.nx-tv').count()>0,'TV-ikon i ön');
 assert.equal(await pg.locator('.nx-spk:not(.nx-tv)').count(),0,'Ingen högtalarikon när bara TV:n spelar');
 await h.shot('o-tv');
 await r(`(haData().media.forEach(m=>m.st=m.id==='media_player.stor'?'playing':'off'),render(),1)`);await h.idle(1200);
 assert.equal(await pg.locator('.nx-tv').count(),0,'Högtalare ger högtalarikon');
 assert.ok(await pg.locator('.nx-spk').count()>0);
};
