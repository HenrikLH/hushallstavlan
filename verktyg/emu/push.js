// Notiser (Web Push) i Inställningar → Hemmet: knapp, val per typ och timrar som skickas till väggdatorn.
// Kör: LS='{"haUrl":"https://tavla.example.ts.net","navx":"o"}' node verktyg/emu/run.js verktyg/emu/push.js   Serverdelen: python3 verktyg/push-test.py
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);await h.idle(800);
 await pg.locator('[data-act="settings"]').first().click();await h.idle(800);
 assert.match(await r(`document.body.innerHTML`),/Slå på notiser/,'knapp syns');
 await r(`(lsSet('push',JSON.stringify({on:1,vill:['klar','robot','tm']})),render(),1)`);await h.idle(400);
 assert.equal(await r(`document.querySelectorAll('[data-act="pushVill"]').length`),10);
 assert.equal(await r(`document.querySelectorAll('[data-act="pushVill"]:checked').length`),10,'nya typer påslagna för den som redan hade notiser');
 await r(`(ACT.pushVill('klar'),1)`);await h.idle(300);assert.equal(await r(`pushVal().vill.includes('klar')`),false);
 await r(`(render(),1)`);await h.idle(300);assert.equal(await r(`pushVal().vill.length`),9,'avslaget val står sig');
 await r(`(S.timers.push({k:'t9',label:'Ägg',end:Date.now()+60000,dur:60000,ring:false,rid:''}),1)`);
 assert.equal(await r(`JSON.stringify(pushTimers().map(t=>[t.id,t.titel,Math.round(t.t-Date.now()/1000)]))`),'[["t9","Ägg",60]]');
 await pg.waitForTimeout(300);
};
