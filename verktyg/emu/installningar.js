// Personval, utfällning, formulärutkast och namnbyte med befintliga personkopplingar.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s),click=async s=>{const el=pg.locator(s).first();if(!await el.isVisible()){const d=pg.locator('.pref-section').filter({has:el});if(await d.count()){if(await pg.locator('.pref-section[open]').count()){await pg.evaluate(()=>window.__d('ACT.prefBack()'));await h.idle(400)}await d.locator('summary').click()}}await el.click();await h.idle(400)};
 const orig=await read('({people:personList(),me:S.me,accent:ACCENT,theme:S.theme})'),ids=orig.people.map(x=>x.n),label='Alex, Test: 🧪';
 if(!await pg.locator('form[data-form="settings"]').isVisible()){await pg.locator('[data-act="settings"]').first().click();await h.idle(500)}
 assert.deepEqual(await pg.locator('.pref-section>summary span').allTextContents(),['Personer','Mat','Hemmet','Översikt','Kalender','Att göra','Ekonomi','Födelsedagar','Utseende','Enheten','Notiser','Utvecklarläge']);
 for(const [name,section] of [['budget','mat'],['wd','attgora'],['p1','personer']])assert.equal(await pg.locator('[name="'+name+'"]').evaluate(x=>x.closest('.pref-section').dataset.k),'pref-'+section);
 // Kategorier får inte dölja UI 2.0:s reglage eller hjälptexternas utfällning.
 const appearance=pg.locator('.pref-section[data-k="pref-utseende"]');
 await click('.pref-section[data-k="pref-utseende"]>summary');
 const help=appearance.locator('.sh-hj').first();
 if(!await read('U3')&&!await read('U5')){ // Form på knappar finns bara i UI 2.0 (borttaget val)
  assert.equal(await help.getAttribute('aria-expanded'),'false');
  const hid=await help.getAttribute('data-id'),foot=pg.locator('[data-hj="'+hid+'"]');assert.equal(await foot.isVisible(),false);
  await help.click();await h.idle(250);assert.equal(await foot.isVisible(),true);assert.equal(await help.getAttribute('aria-expanded'),'true');
  await help.click();assert.equal(await foot.isVisible(),false);
  const original=await read('SEGSTIL');
  for(const shape of ['standard','kapsel','klassisk']){
   await click('[data-act="segstil"][data-id="'+shape+'"]');
   const style=await appearance.locator('.segc').first().evaluate(x=>{const c=getComputedStyle(x),b=getComputedStyle(x.closest('.pref-body')),t=getComputedStyle(x.querySelector('.seg-thumb')),card=getComputedStyle(x.closest('.pref-section')),active=getComputedStyle(x.querySelector('[aria-pressed=true]'));return{bg:c.backgroundColor,body:b.backgroundColor,radius:parseFloat(c.borderRadius),thumb:t.backgroundColor,card:card.backgroundColor,border:parseFloat(card.borderTopWidth),ink:active.color}});
   assert.notEqual(style.bg,style.body,'Reglagets yttre spår ska skilja sig från bakgrunden');assert.notEqual(style.bg,style.thumb,'Aktivt val ska synas');assert.ok(style.radius>0);
   assert.equal(style.card,style.body,'Rubrik och innehåll ska ligga i samma sammanhängande ruta');assert.ok(style.border>0,'Rutan ska ha en synlig yttergräns');
   const lum=s=>s.match(/[\d.]+/g).slice(0,3).map(Number).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0),contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
   assert.ok(contrast(style.ink,style.thumb)>=4.5,'Det aktiva valet ska ha läsbar text');
   if(await read('isDark()'))assert.ok(contrast(style.thumb,style.bg)>=3,'B: ljust aktivt val ska tydligt skilja sig från spåret i mörkt läge');
   assert.equal(await appearance.locator('[data-act="segstil"][aria-pressed="true"]').count(),1);
   if(shape==='kapsel')await h.shot('installningar-b-runda');
  }
  await click('[data-act="segstil"][data-id="'+original+'"]');await h.shot('installningar-utseende');
  await appearance.locator('.sh-hj').first().click();await h.idle(250);await h.shot('installningar-hjalp');
  await click('[data-act="flikrad"][aria-pressed="true"]');assert.equal(await appearance.locator('.sh-hj').first().getAttribute('aria-expanded'),'true');
 }
 await pg.evaluate(()=>window.__d('ACT.prefBack()'));await h.idle(500);
 await click('.pref-section[data-k="pref-personer"]>summary');await h.shot('personer-lista');
 await click('[data-act="personFold"][data-id="0"]');assert.equal(await read('S.me'),orig.me);
 await pg.locator('[name="p1"]').fill('Utkast');
 await pg.locator('label').filter({has:pg.locator('input[data-change="personColor"][data-id="0"][value="gron"]')}).first().click();await h.idle(500);
 assert.equal(await pg.locator('[name="p1"]').inputValue(),'Utkast');assert.equal(await pg.locator('[name="c1"]').inputValue(),'gron');assert.ok(await pg.locator('[data-strip="pc0"]').evaluate(x=>x.scrollLeft>0),'Färgraden ska behålla scrollpositionen');assert.equal(await read('personLabel(people()[0])'),orig.people[0].label);
 await click('.person-select[data-id="'+ids[0]+'"]');assert.equal(await read('S.me'),ids[0]);
 await click('[data-act="personFold"][data-id="0"]');await click('[data-act="personFold"][data-id="0"]');assert.equal(await pg.locator('[name="p1"]').inputValue(),'Utkast');
 await pg.evaluate(()=>window.__d('closeSheets();render()'));await h.idle(500);await click('[data-act="settings"]');assert.equal(await pg.locator('[name="p1"]').inputValue(),orig.people[0].label);assert.equal(await read('personColor(0)'),orig.people[0].c||'indigo');
 // All fixtures live in the emulator. Existing records must never be renamed or reassigned.
 const st=h.sheet('Inställningar'),put=(k,v)=>{const r=st.find(r=>r[0]===k);if(r)r[1]=JSON.stringify(v);else st.push([k,JSON.stringify(v)])};
 put('ekonomi',{personal:{[ids[0]]:[{id:'person-cost',name:'Testkostnad',amount:100,period:'månad'}]}});put('ekonomi_inkomst',{'2026-10':{[ids[0]]:20000,[ids[1]]:10000}});put('betyg',{'person-recipe':{p:{[ids[0]]:{s:4,v:'igen'}}}});
 h.sheet('Uppgifter').push([false,'Gammal uppgift','2026-10-19',ids[0],'','person-task','egen','']);
 h.sheet('Städ').push(['person-clean','Kök','Gammal syssla',1,5,'','','',ids[0],'','','','']);
 h.sheet('Händelser').push(['2026-10-19','09:00','Möte',ids[0],'kalender','person-event','']);
 await pg.reload();await h.idle(1400);await click('[data-act="settings"]');await click('[data-act="personFold"][data-id="0"]');
 await pg.locator('[name="p1"]').fill(orig.people[0].label);
 await pg.locator('label').filter({has:pg.locator('input[data-change="personColor"][data-id="0"][value="gron"]')}).first().click();await h.idle(400);await h.shot('personer-andra');
 await pg.locator('[name="p1"]').fill(label);
 await click('form[data-form="settings"] .sheet-head .strong');await h.idle(1300);await h.waitFlush();
 assert.deepEqual(await read('people()'),ids);assert.equal(await read('personLabel(people()[0])'),label);assert.equal(await read('personColor(0)'),'gron');assert.equal(await read('S.me'),ids[0]);
 assert.equal(await read('D().tasks.find(x=>x.id==="person-task").who'),ids[0]);assert.equal(await read('D().clean.find(x=>x.id==="person-clean").who'),ids[0]);assert.equal(await read('D().events.find(x=>x.id==="person-event").who'),ids[0]);
 assert.equal(await read('ekoCalc("2026-10").per.find(x=>x.p===people()[0]).inc'),20000);assert.equal(await read('ekoData().personal[people()[0]][0].id'),'person-cost');assert.equal(await read('ratings()["person-recipe"].p[people()[0]].s'),4);
 assert.deepEqual(await read('({accent:ACCENT,theme:S.theme})'),{accent:orig.accent,theme:orig.theme});
 await click('#nav [data-act="nav"][data-id="uppgifter"]');await click('[data-act="taskTab"][data-id="lista"]');assert.ok((await pg.locator('main').innerText()).includes(label));
 await click('[data-act="taskEdit"][data-id="person-task"]');assert.equal(await pg.locator('[name="who"]').inputValue(),ids[0]);assert.equal(await pg.locator('[name="who"] option:checked').innerText(),label);await click('[data-act="sheetClose"]');
 await click('#nav [data-act="nav"][data-id="kalender"]');await click('.cal-grid [data-act="calDay"][data-id="2026-10-19"]');assert.ok((await pg.locator('main').innerText()).includes(label));
 await pg.reload();await h.idle(1400);assert.equal(await read('personLabel(people()[0])'),label);assert.equal(await read('S.me'),ids[0]);
 await click('[data-act="settings"]');await click('[data-act="personFold"][data-id="0"]');
 await pg.locator('[name="p1"]').fill(orig.people[1].label);await click('form[data-form="settings"] .sheet-head .strong');assert.ok(await pg.locator('form[data-form="settings"]').isVisible());assert.equal(await read('personLabel(people()[0])'),label);
 // Restore display choices before the general scenario; IDs/fixtures deliberately remain for coverage.
 await pg.locator('[name="p1"]').fill(orig.people[0].label);
 const c='indigo';await pg.locator('label').filter({has:pg.locator('input[data-change="personColor"][data-id="0"][value="'+c+'"]')}).first().click();await h.idle(400);
 await click('form[data-form="settings"] .sheet-head .strong');await h.idle(1200);await h.waitFlush();assert.equal(await read('personLabel(people()[0])'),orig.people[0].label);
 await click('[data-act="settings"]');await click('[data-act="me"][data-id="'+orig.me+'"]');
 await click('[data-act="farg"]');assert.equal(await pg.locator('[data-change="pcol"]').count(),0);await click('#overlay [data-act="settings"]');
 assert.ok(await pg.locator('form[data-form="settings"]').isVisible());console.log('PASS: inställningskategorier, separat användarval/pil, färg/namnutkast, Avbryt, namnbyte/omstart, stabila uppgifts-/kalender-/ekonomi-/betygskopplingar och oförändrat tema');
};
