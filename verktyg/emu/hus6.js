// Smart hem: sex lika stora rutor (Henrik 10/12, A). LS='{"haDemo":"1"}', THEME=dark. Vägg: lägg till "wall":"1","me":"" och VP=1368x912.
// Kontrollerar ordning, lika storlek, robotens tidsestimat (plan och utan plan), att diskmaskinens kort öppnas och väggens stora/små rutor.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const vagg=/"wall":"1"/.test(process.env.LS||'');
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(900);
 // som Henriks hem: lampor bara i Kök, Vardagsrum och Sovrum; ingen högtalare spelar
 await pg.evaluate(()=>window.__d(`haData().lampor.forEach(l=>{if(l.rum==='Hall')l.rum=''});haData().media.forEach(m=>m.st='off');render()`));await h.idle(600);
 const box=pg.locator('section.hus6');assert.equal(await box.count(),1,'Sex-rutan finns');
 const n=await box.locator('.ot-r6b').evaluateAll(L=>L.map(e=>e.querySelector('b').textContent));console.log('RUTOR',n.join(','));
 assert.deepEqual(n,['Kök','Vardagsrum','Sovrum','Dammsugare','Diskmaskin','Högtalare'],'Ordning');
 const mat=async()=>box.locator('.ot-r6b').evaluateAll(L=>L.map(e=>Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)));
 let w=await mat();console.log('STORLEK',w.join(' '));assert.equal(new Set(w).size,1,'Jämnstora');
 // långa namn ska synas hela: döp om rum och maskin och kräv att ingen text kortas av (rutan förblir kvadratisk)
 if(vagg){await pg.evaluate(()=>window.__d(`(()=>{haData().lampor.forEach(l=>{if(l.rum==='Kök')l.rum='Arbetsrummet';if(l.rum==='Vardagsrum')l.rum='Gästrummet uppe'});haData().apparater.find(a=>a.typ==='disk').n='Diskmaskinen';render()})()`));await h.idle(900);
  const k=await pg.evaluate(()=>[...document.querySelectorAll('.ot-r6b>b,.ot-r6b>small')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent));console.log('AVKORTADE',JSON.stringify(k));assert.equal(k.length,0,'Ingen text kortas av: '+k);
  const m=await mat();assert.equal(new Set(m).size,1,'Fortfarande lika stora ('+m[0]+')')}
 const rob=()=>box.locator('.ot-r6b[data-id="vacuum.dammsugare"] small').innerText();
 assert.match(await rob(),/^\d+ % – ca \d+ min$/,'Utan plan: ca-estimat ur städtid och procent ('+await rob()+')');
 // med plan från appen: lärt estimat
 await pg.evaluate(()=>window.__d(`(()=>{const a=haData().apparater.find(x=>x.typ==='robot'),R=a.rum.slice(0,3).map(r=>r.id);a.plan={steg:[{typ:'damm',rum:R,x:1}],i:0,klara:[[R[0]]],nu:R[1],nuT:Date.now()/1e3-120};render()})()`));await h.idle(500);
 console.log('ROBOT',await rob());assert.match(await rob(),/^\d+ % – \d+ (min|h)/,'Plan: procent och estimat');assert.match(await box.locator('.ot-r6b[data-id="diskmaskin"] small').innerText(),/^\d+ % – \d+ min$/,'Disk: procent och tid');
 if(vagg){const k=await box.locator('.ot-r6.fit-kompakt,.ot-r6.fit-mellan').count();console.log('KOMPAKT utan spelare',k);assert.equal(k,0,'Stora rutor när inget spelar');
  {const [b,hh]=(await mat())[0].split('x').map(Number);assert.ok(Math.abs(b-hh)<=2,'Kvadratiska rutor ('+b+'x'+hh+')')}assert.equal(await box.locator('.ot-r6b b').evaluateAll(L=>L.filter(e=>e.scrollWidth>e.clientWidth).length),0,'Inga avkortade namn');await h.shot('hus6-vagg-stora');
  await pg.evaluate(()=>window.__d(`haData().media.find(m=>m.id==='media_player.stor').st='playing';render()`));await h.idle(900);
  w=await mat();console.log('MED SPELARE',w.join(' '),'klass',await box.locator('.ot-r6').getAttribute('class'));
  const ov=await box.evaluate(e=>e.scrollHeight-e.clientHeight);assert.ok(ov<=1,'Inget skärs av ('+ov+')');await h.shot('hus6-vagg-spelar');return}
 await box.evaluate(e=>scrollBy(0,e.getBoundingClientRect().top-60));await h.idle(500);await h.shot('hus6',1);const bb=await box.boundingBox(),sy=await pg.evaluate(()=>scrollY);console.log('BOX',JSON.stringify({x:bb.x,y:bb.y+sy,w:bb.width,h:bb.height}));
 await box.locator('.ot-r6b[data-id="diskmaskin"]').click();await h.idle(900);
 assert.match(await pg.locator('#overlay').innerText(),/Diskmaskin/i,'Diskmaskinens kort öppnas');
};
