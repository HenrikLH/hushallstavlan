const assert=require('node:assert/strict');
// Adaptiv budget (Henrik 20/12): Inkomst under månaden, Sammanfattning med poster som fälls ut (Fasta utgifter, Mat och husgeråd,
// Spar per person → Pension/Avanza/Lysa/Buffert → konton, Lekpeng, Kvar i potten utan pil), redigering och budgetförslaget.
// PROC=1 kör procentuell ekonomi. Bilder: eko-b-*.
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s),J=async s=>JSON.parse(await rd('JSON.stringify('+s+')')),ps=await J('people()'),PROC=process.env.PROC==='1';
 // el.click() räknas inte som tryck: håll väggen kvar i Ekonomi (annars går den tillbaka till Översikt efter 2 min)
 const klick=async s=>{await pg.evaluate(s=>{window.__d('A.user=A.touch=Date.now()');const e=document.querySelector(s);if(!e)throw new Error('saknas '+s);e.scrollIntoView({block:'center'});e.click()},s);await h.idle(650)};
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{if(!${PROC})o.pott=1;o.shared=[{id:'h',name:'Hyra',amount:11800,period:'månad'},{id:'el',name:'El',amount:900,period:'månad'},{id:'fb',name:'Försäkringar',amount:3600,period:'kvartal'},{id:'bb',name:'Bredband',amount:399,period:'månad'}];
   o.personal={[ps[0]]:[{id:'c0',name:'CSN',amount:1450,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],[ps[1]]:[{id:'g1',name:'Gym',amount:399,period:'månad'},{id:'c1',name:'CSN',amount:1100,period:'månad'}]};
   o.spar=[{id:'sa',name:'Buffert',amount:2000,konto:'SEB',who:'shared'},{id:'a1',name:'Avanza ISK',amount:1500,typ:'avanza',who:ps[0]},{id:'a2',name:'Avanza KF',amount:500,typ:'avanza',who:ps[0]},
    {id:'p0',name:'Privat pension',amount:800,konto:'Avanza',who:ps[0],fast:1},{id:'l1',name:'Lysa',amount:600,konto:'Lysa',who:ps[1]},{id:'b1',name:'Buffert',amount:500,typ:'buffert',who:ps[1]}];
   o.matM={[m]:7000};o.mpM={[m]:{[ps[0]]:9000,[ps[1]]:8000}};return o});return 1})()`);
 await h.waitFlush();
 await klick('[data-act="nav"][data-id="hemmet"]');await klick('.hem-kort button[data-id="ekonomi"]');
 if(await pg.locator('.pin').count())for(const k of '1912')await klick('[data-act="pin"][data-id="'+k+'"]');
 // ordningen: månad, inkomst, sammanfattning
 const ord=await pg.evaluate(()=>['E1','E2','E13'].map(r=>{const e=document.querySelector('[data-ref="'+r+'"]');return e?e.getBoundingClientRect().top:null}));
 assert.ok(ord.every(x=>x!=null)&&ord[0]<ord[1]&&ord[1]<ord[2],'ordningen är fel: '+ord);
 assert.equal(await pg.locator('[data-ref="E10"],[data-ref="E14"],[data-ref="E4"]').count(),0,'undersidornas rutor ligger på huvudsidan');
 assert.ok(await pg.locator('[data-ref="E13"] .ek-tal').count(),'stora talet saknas');
 if(PROC){const rader=await pg.evaluate(()=>[...document.querySelectorAll('#main .korthet .kh-d0')].map(r=>({t:r.querySelector('.grow').textContent,pil:!!r.querySelector('.eko-chev'),ic:!!r.querySelector('.ek-ic')})));console.log('POSTER',JSON.stringify(rader));
  assert.deepEqual(rader.map(r=>r.t),['Fasta utgifter','Mat och husgeråd','Spar','Lekpeng','Buffert']);assert.deepEqual(rader.map(r=>r.pil),[true,true,true,true,false],'pilarna stämmer inte');assert.ok(rader.every(r=>r.ic))}
 else{// Gemensam: en vy med korten och kontolistan per ägare, ingen egen Överföringar-sida
  assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('.ovl-h')].map(e=>e.innerText.split('\n')[0].trim())),['Gemensamt','Henrik','Cornelia']);assert.equal(await pg.locator('.ek-r[data-id="over"]').count(),0);assert.equal(await pg.locator('.kbu-ko').count(),1);assert.ok(await pg.evaluate(()=>[...document.querySelectorAll('.ovl-r')].every(r=>!!r.querySelector('.eko-chev')===!!r.querySelector('[data-act="ekoX"]'))),'pil utan utfällning')}
 // summorna går ihop med inkomsten
 const B=await J('budNu(thisMonth())');
 if(!PROC)assert.equal(Math.round(B.fasta+B.mh+B.spar+B.lekT+B.kvar),59000,'posterna blir inte inkomsten');
 await h.shot('eko-b-1-sammanfattning');await pg.evaluate(()=>scrollTo(0,9999));await h.idle(900);await h.shot('eko-b-1b-nere');await pg.evaluate(()=>scrollTo(0,0));await h.idle(300);
 // fäll ut Spar: ett led per ägare, Henrik har sina konton
 if(!PROC){await klick('[data-act="ekoX"][data-id="spar|prio"]');assert.equal(await pg.locator('.sp-item [data-sp-grip]').count(),3,'draghandtagen saknas');assert.ok(await pg.locator('.ovl-i[data-act="ekoSpar"]').count()>4,'kontona syns inte')}
 else{ await klick('[data-act="ekoX"][data-id="spar"]');
   await klick('[data-act="ekoX"][data-id="spar|prio"]');assert.equal(await pg.locator('.sp-item [data-sp-grip]').count(),3,'draghandtagen saknas');await klick('[data-act="ekoX"][data-id="spar|prio"]');
   await klick('[data-act="ekoX"][data-id="spar|'+ps[0]+'"]');
   const konton=await pg.evaluate(k=>[...document.querySelector('[data-id="'+k+'"]').nextElementSibling.querySelectorAll('.kh-r')].map(e=>e.innerText.replace(/\s+/g,' ').trim()),'spar|'+ps[0]);
   console.log('AVANZA',JSON.stringify(konton));
   assert.ok(konton.some(t=>/Avanza ISK.*1 500/.test(t))&&konton.some(t=>/Avanza KF.*500/.test(t)),'kontona syns inte');
   await pg.evaluate(k=>{document.querySelector('[data-id="'+k+'"]').scrollIntoView({block:'center'})},'spar|'+ps[0]);await h.idle(400);
   await h.shot('eko-b-2-spar-utfallt');}
 // lägg till ett Lysakonto för Henrik från raden
 await pg.evaluate(p=>document.querySelector('[data-act="ekoSpar"][data-who="'+p+'"]').click(),ps[0]);await h.idle(500);
 await pg.evaluate(()=>document.querySelector('#overlay input[name="typ"][value="lysa"]').click());
 assert.equal(await pg.evaluate(()=>document.querySelector('#overlay input[name="who"]:checked').value),ps[0]);
 await h.shot('eko-b-3-nytt-konto');
 await pg.fill('#overlay input[name="amount"]','300');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 const ny=await J(`sparAlla().find(x=>x.who==='${ps[0]}'&&x.typ==='lysa')`);assert.ok(ny&&ny.amount===300&&ny.name==='Lysa','nytt konto: '+JSON.stringify(ny));
 // ändra ett konto
 await klick('[data-act="ekoSpar"][data-id="a2"]');await pg.fill('#overlay input[name="amount"]','700');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 assert.equal(await rd(`sparAlla().find(x=>x.id==='a2').amount`),700);
 // fasta utgifter och mat och husgeråd
 const O=PROC?'':'ov|';if(PROC)await klick('[data-act="ekoX"][data-id="fasta"]');await klick('[data-act="ekoX"][data-id="'+O+'fasta|shared"]');
 assert.ok(await pg.locator('[data-act="ekoCost"][data-id="bb"]').count(),'Bredband syns inte under Gemensamt');
 await klick('[data-act="ekoX"][data-id="'+O+'mat"]');await klick(PROC?'.kh-sub [data-act="ekoMat"]':'.ovl-u[data-act="ekoMat"]');
 await pg.fill('#overlay input[name="hg"]','800');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 assert.equal(await rd('husBudget(thisMonth()).b'),800);
 await pg.evaluate(()=>{document.querySelector('[data-act="ekoX"][data-id$="mat"]').scrollIntoView({block:'start'});scrollBy(0,-120)});await h.idle(400);
 await h.shot('eko-b-4-fasta-mat');
 // Överföringar-sidan: överföringarna och de fasta listorna med bekräftelser
 if(PROC)await klick('.ek-r[data-id="over"]');
 assert.ok(await pg.locator(PROC?'[data-ref="E3"]':'[data-ref="E11"]').count(),'överföringarna saknas');assert.ok(!PROC||await pg.locator('[data-ref="E4"]').count(),'fasta listan saknas');
 await h.shot('eko-b-4b-overforingar');if(PROC)await klick('.rcp-top [data-act="ekoSida"]');
 // förslaget
 // i Gemensam ligger Förslag i kortet Kvar i potten (eko-fordelning.js); bladet används när inget finns att fördela
 if(PROC)await klick('[data-act="budForslag"]');else{await rd('(ACT.budForslag(),1)');await h.idle(500)}
 const F=await J('budForslag(thisMonth())');console.log('FORSLAG',JSON.stringify({fri:F.fri,spar:F.spar,lek:F.lek,kvar:F.kvar,konto:F.konto,R:F.R}));
 assert.ok(F.fri>0&&F.spar>0);assert.equal(F.konto.p0,undefined,'fast pension ändrades');
 if(!PROC)assert.ok(Math.abs(F.las+F.spar+F.ofo+F.lekT+F.kvar-F.fri)<1,'förslaget går inte ihop');
 await pg.waitForTimeout(2500);await h.shot('eko-b-5-forslag');if(!process.env.VP){await pg.evaluate(()=>{const e=[...document.querySelectorAll('#overlay *')].find(e=>e.scrollHeight>e.clientHeight+10&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(e)e.scrollTop=9999});await h.idle(300);await h.shot('eko-b-5b-forslag-regler');}
 await klick('#overlay [data-act="budSteg"][data-id="spar"][data-d="5"]');
 assert.equal(await rd('budRegler().spar'),45,'steget sparades inte');
 // beloppen i bladet räknas om direkt efter trycket
 const kr2=await pg.evaluate(()=>document.querySelector('#overlay .bf-steg:has([data-id="spar"]) .bf-kr').textContent.replace(/\D/g,''));const F45=await J('budForslag(thisMonth())');
 assert.equal(Number(kr2),F45.spar+(PROC?0:F45.las),'sparbeloppet räknades inte om');
 if(!process.env.VP){await pg.evaluate(()=>{const e=[...document.querySelectorAll('#overlay *')].find(e=>e.scrollHeight>e.clientHeight+10&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(e)e.scrollTop=9999});await h.idle(300);await h.shot('eko-b-5c-efter-steg')}
 if(!PROC){await klick('#overlay [data-act="budDel"][data-id="inkomst"]');assert.equal(await rd('budRegler().del'),'inkomst')}
 await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(700);await h.waitFlush();
 const F2=await J('budForslag(thisMonth())'),B2=await J('budNu(thisMonth())');
 console.log('EFTER',JSON.stringify({lek:B2.lek,F2lek:F2.lek,kvar:B2.kvar,spar:B2.spar}));
 for(const id in F2.konto)assert.equal(await rd(`sparAlla().find(x=>x.id==='${id}').amount`),F2.konto[id],'kontot '+id+' följer inte förslaget');
 for(const p of ps)assert.ok(Math.abs((PROC?B2.lek:B2.lekB)[p]-F2.lek[p])<1,'lekpengen följer inte förslaget för '+p);
 if(PROC)assert.ok(/följer förslaget/.test(await pg.locator('.kh-forslag').innerText()),'raden säger inte att budgeten följer förslaget');
 await pg.evaluate(()=>{document.querySelector('[data-ref="E1"]').scrollIntoView({block:'start'});scrollBy(0,-60)});await h.idle(400);
 await h.shot('eko-b-6-efter');
 // stäng och öppna en post: Kvar i potten är inte tryckbar
 if(PROC)assert.equal(await pg.locator('.kh-d0:not(button)').count(),1);
 // lekpengen (Gemensam): tryck på personen → bladet för personen; lekpengen minskas inte av spar
 if(!PROC){await klick('[data-act="ekoX"][data-id="ov|lek|'+ps[0]+'"]');await klick('.ovl-u[data-act="ekoMp"][data-id="'+ps[0]+'"]');assert.equal(await rd('S.sheet'),'mpeng','beloppet öppnar bladet');assert.equal(await rd('S.mpP'),ps[0]);await pg.fill('#overlay input[name="p0"]','5000');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
  assert.equal(Math.round(await rd(`budNu(thisMonth()).lekB['${ps[0]}']`)),5000,'lekpengen blev inte 5000')}
 console.log('PASS eko-budget')};
