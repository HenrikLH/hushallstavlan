const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
await r(`(haData().media.forEach(m=>m.st='off'),haData().media.push({id:'media_player.chromecast_hd',n:'Chromecast HD',hn:'Chromecast HD',st:'playing',vol:30}),S.view='oversikt',render(),1)`);
assert.equal(await r(`haMedIgang()`),false);assert.equal(await r(`habSpelar().length`),0);
await r(`(haData().media.find(m=>m.id!=='media_player.chromecast_hd').st='playing',1)`);
assert.equal(await r(`haMedIgang()`),true);assert.equal(await r(`habSpelar().map(m=>m.id).includes('media_player.chromecast_hd')`),false);console.log('OK tvhog')}
