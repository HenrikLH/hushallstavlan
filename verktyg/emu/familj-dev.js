// Familj i utvecklarläge: riktiga födelsedagspersoner, relationer och dataisolering.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const sheet=()=>h.sheet('Inställningar'),row=k=>sheet().find(r=>r[0]===k);
 const setRow=(k,v)=>{const r=row(k);if(r)r[1]=v;else sheet().push([k,v])};
 const birthdays=[['Anna','05-12'],['Erik','06-05'],['Maja','08-18'],['Leo','11-03'],['Ella','08-29'],['Morfar','03-02']].map(([namn,datum])=>({namn,datum}));
 setRow('fodelsedagar',JSON.stringify(birthdays));
 const origWishes=JSON.parse(row('onskelista')?.[1]||'[]'),other=origWishes.filter(x=>!x.fod);
 setRow('onskelista',JSON.stringify(other));
 await pg.reload();await h.idle(1400);
 const click=async s=>{if(s.startsWith('#nav')&&await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(600)}await pg.locator(s).first().click();await h.idle(380)},main=()=>pg.locator('main').innerText();
 assert.equal(await pg.locator('[data-act="familjOpen"]').count(),0,'Familj syns inte utanför DEV');
 await click('[data-act="settings"]');
 if(!(await pg.locator('details[data-k="pref-avancerat"]').evaluate(x=>x.open)))await click('details[data-k="pref-avancerat"] > summary');
 await click('[data-act="dev"]');
 assert.equal(await pg.locator('[data-act="familjOpen"]').count(),1,'Utvecklarvyn ska bli synlig');
 await click('[data-act="familjOpen"]');
 assert.ok((await main()).includes('6 personer'),'Familj använder riktiga födelsedagar');
 assert.ok(!(await main()).includes('Britt'),'Gamla demopersoner får inte visas');
 await h.shot('familj-dev-riktig-start');
 await click('[data-act="nav"][data-id="slaktPersoner"]');
 assert.equal(await pg.locator('[data-act="slaktEdit"]').count(),6,'Alla födelsedagspersoner finns att redigera');
 await h.shot('familj-dev-personer');
 await click('[data-act="slaktEdit"][data-id="Anna|05-12"]');
 assert.equal(await pg.locator('form[data-form="slaktRel"]').count(),1);
 await pg.selectOption('select[name="slPartner"]','Erik|06-05');
 await pg.locator('input[name="slChild"][value="Maja|08-18"]').check();
 await pg.locator('input[name="slChild"][value="Leo|11-03"]').check();
 await h.shot('familj-dev-relationer');
 await click('form[data-form="slaktRel"] .tb.strong');await h.waitFlush();
 const fst=JSON.parse(row('onskelista')[1]),sr=fst.find(x=>x.fod)?.sr;
 assert.ok(sr,'Relationerna lagras under födelsedagsobjektet');
 assert.ok(sr.par['Maja|08-18'].includes('Anna|05-12'),'Anna har Maja som barn');
 assert.equal(sr.partners.length,1,'Partner sparad');
 assert.deepEqual(fst.filter(x=>!x.fod),other,'Övriga önskemål ska bevaras');
 await click('[data-act="slaktEdit"][data-id="Maja|08-18"]');
 await pg.locator('input[name="slParent"][value="Erik|06-05"]').check();
 await pg.locator('input[name="slSibling"][value="Morfar|03-02"]').check();
 await pg.locator('input[name="slChild"][value="Ella|08-29"]').check();
 await click('form[data-form="slaktRel"] .tb.strong');await h.waitFlush();
 const newWishes=JSON.parse(row('onskelista')[1]).find(x=>x.fod).sr;
 assert.ok(newWishes.siblings.some(p=>p.includes('Morfar|03-02')&&p.includes('Maja|08-18')),'Syskon sparas utan att tilldela föräldrar');
 assert.deepEqual(newWishes.par['Maja|08-18'].sort(),['Anna|05-12','Erik|06-05'].sort(),'Båda föräldrarna valdes i ett steg');
 await click('[data-act="nav"][data-id="familj"]');
 await click('[data-act="nav"][data-id="slakt"]');

 assert.equal(await pg.locator('.fam3-viewport').count(),1,'Ett riktigt visuellt träd visas');
 assert.equal(await pg.locator('.fam3-node').count(),6,'Alla sex personer finns på samma canvas');
 assert.ok(await pg.locator('.fam3-edge').count()>0,'Familjekopplingar ritas');
 await pg.locator('.fam3-viewport').evaluate(el=>{el.scrollIntoView({block:'center'})});
 await h.shot('familj-v3-hela');
 await click('[data-act="slaktV3Fit"]');
 const scaleFit=await pg.locator('.fam3-scale').innerText();
 await click('[data-act="slaktV3Zoom"][data-id="plus"]');
 assert.notEqual(await pg.locator('.fam3-scale').innerText(),scaleFit,'Zoom ändrar skalan');
 await click('[data-act="slaktV3Center"]');
 await click('.fam3-node[data-id="Maja|08-18"]');
 assert.ok((await pg.locator('.fam3-detail').innerText()).includes('Maja'),'Personval visar detaljpanel utan att ta bort trädet');
 assert.equal(await pg.locator('.fam3-viewport').count(),1);
 await click('[data-act="slaktVy"][data-id="alla"]');
 await click('[data-act="slaktVy"][data-id="fokus"]');
 assert.ok(await pg.locator('.fam3-node.muted').count()>0,'Fokus tonar ned andra personer utan att ta bort trädet');
 await h.shot('familj-v3-fokus');
 // Simulera en- och tvåfingergester: kameran ska förflyttas och zooma utan menybyte.
 const moved=await pg.locator('.fam3-viewport').evaluate(el=>{
  const stage=el.querySelector('.fam3-stage'),before=stage.getAttribute('transform'),r=el.getBoundingClientRect();
  const dispatch=(type,id,x,y,target=el)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:id,clientX:r.left+x,clientY:r.top+y}));
  dispatch('pointerdown',501,100,200);dispatch('pointermove',501,150,226,document);dispatch('pointerup',501,150,226,document);
  return before!==stage.getAttribute('transform');
 });
 assert.ok(moved,'Panorering flyttar kameran');
 const pinch=await pg.locator('.fam3-viewport').evaluate(el=>{
  const r=el.getBoundingClientRect(),stage=el.querySelector('.fam3-stage'),before=stage.getAttribute('transform');
  const dispatch=(type,id,x,y,target=el)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:id,clientX:r.left+x,clientY:r.top+y}));
  dispatch('pointerdown',601,110,180);dispatch('pointerdown',602,210,180);
  dispatch('pointermove',602,285,180,document);
  dispatch('pointerup',602,285,180,document);dispatch('pointerup',601,110,180,document);
  return before!==stage.getAttribute('transform');
 });
 assert.ok(pinch,'Nypzoom ändrar kamerans transform');

 await click('[data-act="slaktEdit"][data-id="Maja|08-18"]');
 // Cykler får inte gå att spara.
 await pg.locator('input[name="slParent"][value="Ella|08-29"]').check();
 await click('form[data-form="slaktRel"] .tb.strong');
 assert.equal(await pg.locator('form[data-form="slaktRel"]').count(),1,'Cirkulär relation avvisas');
 await click((await pg.evaluate(()=>window.__d('ACT.prefBack()')),(await pg.locator('form[data-form="settings"]').count())?'form[data-form="settings"] .sheet-head .strong':'[data-act="sheetClose"]'));
 const unchanged=JSON.stringify(birthdays);
 assert.equal(row('fodelsedagar')[1],unchanged,'Födelsedagar är helt oförändrade');
 await pg.reload();await h.idle(1200);
 await click('#nav [data-act="nav"][data-id="oversikt"]');
 if(await pg.locator('[data-act="nav"][data-id="fod"]').first().isVisible())await click('[data-act="nav"][data-id="fod"]');else{await click('[data-act="nav"][data-id="hemmet"]');await click('.hem-kort button[data-id="fod"]')}
 assert.equal(await pg.locator('[data-act="fodMode"]').count(),3,'Födelsedagarnas tre visningar finns kvar');
 await click('#nav [data-act="nav"][data-id="oversikt"]');
 await click('[data-act="settings"]');
 if(!(await pg.locator('details[data-k="pref-avancerat"]').evaluate(x=>x.open)))await click('details[data-k="pref-avancerat"] > summary');
 await click('[data-act="dev"]');
 assert.equal(await pg.locator('[data-act="familjOpen"]').count(),0,'Förhandsvisningen döljs när utvecklarläge är av');
};
