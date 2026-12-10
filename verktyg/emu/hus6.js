// Smart hem på telefonen: sex lika stora rutor (förslag 10/12). LS='{"haDemo":"1","hus6":"a"}' (eller "b"), THEME=dark.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(900);
 // som Henriks hem: lampor bara i Kök, Vardagsrum och Sovrum
 await pg.evaluate(()=>window.__d(`haData().lampor.forEach(l=>{if(l.rum==='Hall')l.rum=''});render()`));await h.idle(600);
 const box=pg.locator('section.hus6');assert.equal(await box.count(),1,'Sex-rutan finns');
 const n=await box.locator('.ot-r6b').evaluateAll(L=>L.map(e=>e.querySelector('b').textContent));console.log('RUTOR',n.join(','));
 assert.deepEqual(n,['Kök','Vardagsrum','Sovrum','Dammsugare','Diskmaskin','Högtalare'],'Ordning');
 const w=await box.locator('.ot-r6b').evaluateAll(L=>L.map(e=>Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)));console.log('STORLEK',w.join(' '));
 assert.equal(new Set(w).size,1,'Jämnstora');
 await box.evaluate(e=>scrollBy(0,e.getBoundingClientRect().top-60));await h.idle(500);await h.shot('hus6',1);const bb=await box.boundingBox(),sy=await pg.evaluate(()=>scrollY);console.log('BOX',JSON.stringify({x:bb.x,y:bb.y+sy,w:bb.width,h:bb.height}));
 await box.locator('.ot-r6b[data-id="diskmaskin"]').click();await h.idle(900);
 assert.match(await pg.locator('#overlay').innerText(),/Diskmaskin/i,'Diskmaskinens kort öppnas');await h.shot('hus6-disk');
};
