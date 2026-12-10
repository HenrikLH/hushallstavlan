// Bockbara händelser (Henrik 10/12, Spruta): märkt händelse blir sen under Att göra när dagen gått utan bock; bockas den flyttas den till nästa tillfälle.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),y=await read('addDays(today(),-1)'),n=await read('addDays(today(),27)');
 const U=h.sheet('Uppgifter');U.splice(1);
 const E=h.sheet('Händelser');E.splice(1);E.push([n,'','Spruta','','kalender','1|abc','ar']);
 const I=h.sheet('Inställningar');const R=I.find(r=>r[0]==='onskelista');if(R)R[1]=JSON.stringify(JSON.parse(R[1]).concat([{bock:1,l:[{t:'Spruta',p:y}]}]));else I.push(['onskelista',JSON.stringify([{bock:1,l:[{t:'Spruta',p:y}]}])]);
 await pg.reload();await h.idle(1800);
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
 await pg.evaluate(()=>window.__d("ACT.otFlik('gora')"));await h.idle(500);
 const box=pg.locator('.ot-gora').first();await box.evaluate(el=>el.scrollIntoView({block:'center'}));await h.idle(300);
 const txt=await box.evaluate(e=>e.textContent);assert.ok(txt.includes('Spruta'),'sen Spruta ska synas: '+txt);
 await h.shot('bock-sen');
 await pg.locator('.ot-gora [data-act="taskToggle"][data-id="ev:Spruta"]').first().evaluate(e=>e.click());await h.idle(1500);
 assert.equal(await read("bockL()[0].p"),n,'p flyttas till nästa tillfälle');
 assert.ok(!(await pg.locator('.ot-gora').first().evaluate(e=>e.textContent)).includes('Spruta'),'borta efter bock');
 // märk en annan händelse via bladet
 E.push([t,'','Ta medicin','','kalender','1|def','']);
 await pg.reload();await h.idle(1800);
 const i=await read("D().events.findIndex(e=>e.title==='Ta medicin')");
 await pg.evaluate(i=>window.__d("ACT.evEdit('"+i+"')"),i);await h.idle(600);
 const f=pg.locator('.sheet-panel[data-form="evEdit"]');await f.waitFor();
 await f.locator('input[name="bock"]').evaluate(e=>e.click());await h.shot('bock-blad');
 await f.locator('.tb.strong').click();await h.idle(1200);
 assert.ok((await read("bockL()")).some(x=>x.t==='Ta medicin'&&x.p===t),'märkt med dagens datum');
};
