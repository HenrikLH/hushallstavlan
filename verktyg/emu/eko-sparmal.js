const assert=require('node:assert/strict');
// Sparmål (Henrik 20/12): pension alltid låst, konton med mål fylls i prioritetsordning, lekpengen fälls ut i det som räknas in.
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s),J=async s=>JSON.parse(await rd('JSON.stringify('+s+')')),ps=await J('people()');
 const klick=async s=>{await pg.evaluate(s=>{window.__d('A.user=A.touch=Date.now()');const e=document.querySelector(s);if(!e)throw new Error('saknas '+s);e.scrollIntoView({block:'center'});e.click()},s);await h.idle(650)};
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{o.pott=1;o.shared=[{id:'h',name:'Hyra',amount:14000,period:'månad'},{id:'el',name:'El',amount:900,period:'månad'}];
   o.personal={[ps[0]]:[{id:'c0',name:'CSN',amount:1450,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],[ps[1]]:[{id:'c1',name:'CSN',amount:1100,period:'månad'}]};
   o.spar=[{id:'p0',name:'Privat pension',amount:1000,typ:'pension',who:ps[0]},{id:'a1',name:'Avanza ISK',amount:1500,typ:'avanza',who:ps[0],mal:1500},{id:'a2',name:'Avanza KF',amount:500,typ:'avanza',who:ps[0]},
    {id:'l1',name:'Lysa',amount:600,typ:'lysa',who:ps[1],mal:800},{id:'b0',name:'Buffert',amount:1000,typ:'buffert',who:'shared',mal:2000}];
   o.sparOrd=['b0','a1','l1','a2'];o.matM={[m]:7000};o.mpM={[m]:{[ps[0]]:3000,[ps[1]]:3000}};delete o.bud;return o});return 1})()`);
 await h.waitFlush();
 await klick('[data-act="nav"][data-id="hemmet"]');await klick('.hem-kort button[data-id="ekonomi"]');
 if(await pg.locator('.pin').count())for(const k of '1912')await klick('[data-act="pin"][data-id="'+k+'"]');
 // lekpengen: Henrik har 3000 i månadspeng men CSN, mobil och spar på den → minus, och raderna förklarar varför
 const B=await J('budNu(thisMonth())');console.log('LEK',JSON.stringify(B.lek));assert.ok(B.lek[ps[0]]<0);
 await klick('[data-act="ekoX"][data-id="lek"]');await klick('[data-act="ekoX"][data-id="lek|'+ps[0]+'"]');
 const rader=await pg.evaluate(k=>[...document.querySelector('[data-id="'+k+'"]').nextElementSibling.querySelectorAll('.kh-r')].map(e=>e.innerText.replace(/\s+/g,' ').trim()),'lek|'+ps[0]);
 console.log('RADER',JSON.stringify(rader));
 assert.ok(/^Månadspeng 3 000/.test(rader[0])&&rader.some(t=>/CSN −1 450/.test(t))&&rader.some(t=>/Privat pension.*−1 000/.test(t))&&rader.some(t=>/Höj månadspengen/.test(t)),'lekpengens rader');
 await pg.evaluate(k=>document.querySelector('[data-id="'+k+'"]').scrollIntoView({block:'start'}),'lek');await pg.evaluate(()=>scrollBy(0,-80));await h.idle(400);
 await h.shot('sm-1-lekpeng');
 // gymmet/CSN dras från Henriks konto men betalas ur potten: lekpengen växer med beloppet
 await klick('[data-act="ekoPottVal"][data-id="'+ps[0]+'"]');assert.equal(await rd('S.sheet'),'pottval');await h.shot('sm-1b-ur-potten');
 await pg.evaluate(()=>document.querySelector('#overlay input[name="g_c0"]').click());await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);await h.waitFlush();
 assert.equal(await rd(`ekoList('${ps[0]}').find(x=>x.id==='c0').gem`),1);
 const B2=await J('budNu(thisMonth())');assert.equal(Math.round(B2.lek[ps[0]]-B.lek[ps[0]]),1450,'CSN räknas fortfarande på lekpengen');
 // förslaget: pension låst, mål i ordning
 const F=await J('budForslag(thisMonth())');console.log('F',JSON.stringify({fri:F.fri,pot:F.pot,konto:F.konto,over:F.malOver,las:F.las}));
 assert.equal(F.konto.p0,undefined,'pensionen ändrades');assert.equal(F.las,1000);
 assert.ok(F.konto.b0<=2000&&F.konto.a1<=1500&&F.konto.l1<=800,'mål överskreds');
 if(F.pot>=4300)assert.deepEqual([F.konto.b0,F.konto.a1,F.konto.l1],[2000,1500,800]);
 // Sparmål-sidan från Spar
 await klick('[data-act="ekoX"][data-id="spar"]');await klick('[data-act="ekoSida"][data-id="mal"]');
 assert.equal(await rd('S.ekoSida'),'mal');
 const ord=await pg.evaluate(()=>[...document.querySelectorAll('#main .ml-r .ml-b .ml-t')].map(e=>e.textContent));assert.deepEqual(ord,['Buffert','Avanza ISK','Lysa','Avanza KF']);
 assert.ok(/Privat pension/.test(await pg.locator('#main').innerText()),'pensionen syns inte som låst');
 await h.shot('sm-2-sparmal');
 // flytta Lysa upp
 await klick('[data-act="sparFlytt"][data-id="l1"][data-d="-1"]');await h.waitFlush();
 assert.deepEqual((await J('ekoData().sparOrd')).slice(0,3),['b0','l1','a1']);
 // sätt ett mål på Avanza KF
 await klick('.ml-b[data-id="a2"]');await pg.fill('#overlay input[name="mal"]','300');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 assert.equal(await rd(`sparAlla().find(x=>x.id==='a2').mal`),300);
 const F2=await J('budForslag(thisMonth())');assert.ok(F2.konto.a2<=300);console.log('F2',JSON.stringify({konto:F2.konto,over:F2.malOver}));
 await h.shot('sm-3-efter');
 // förslagsbladet länkar till sidan
 await klick('.rcp-top [data-act="ekoSida"]');await klick('[data-act="budForslag"]');
 assert.ok(await pg.locator('#overlay [data-act="ekoSida"][data-id="mal"]').count(),'länken till Sparmål saknas');
 await pg.evaluate(()=>{const e=[...document.querySelectorAll('#overlay *')].find(e=>e.scrollHeight>e.clientHeight+10&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(e)e.scrollTop=0});await h.idle(300);await h.shot('sm-4-forslag');
 console.log('PASS eko-sparmal')};
