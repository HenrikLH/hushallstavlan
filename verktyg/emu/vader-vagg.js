// Väggens vädersida = väderdashboarden (W17, Henrik 11/12). LS='{"wall":"1","me":"","vaggmeny":"o"}' VP=1368x912 WXYR=1 WXMIX=1 WXPLUS=1
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('[data-act="nav"][data-id="vader"]').first().click();await h.idle(1500);
 assert.ok(await pg.locator('.rl-vsida .nw').count(),'väderdashboarden saknas på Väder');
 assert.ok(await pg.locator('.rl-vsida .wxC-col').count()>=5,'dagskurvan saknas');
 assert.equal(await pg.locator('.rl-vsida .nw-d>div').count(),7,'7 dagar saknas');
 await pg.locator('.rl-vsida .wxC-k button[data-id="1"]').click();await h.idle(600);
 assert.equal(await pg.locator('.rl-vsida .wxC-k button[data-id="1"]').getAttribute('aria-pressed'),'true','1 h går inte att välja');
 await pg.locator('.rl-vsida .wxC-k button[data-id="3"]').click();await h.idle(600);
 await h.shot('vader-vagg-'+(process.env.THEME||'light'));
 await pg.locator('[data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
 assert.ok(await pg.locator('.ot').count(),'Översikt kommer inte tillbaka');
};
