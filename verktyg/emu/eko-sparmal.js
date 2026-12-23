const assert=require('node:assert/strict');
// Sparmål (Henrik 20–21/12): pension alltid låst, typerna fylls i prioritetsordning (Henriks och Cornelias Avanza lika viktiga),
// ordningen dras i handtaget under Spar, lekpengen fälls ut i det som räknas in, egna utgifter kan betalas ur potten.
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s),J=async s=>JSON.parse(await rd('JSON.stringify('+s+')')),ps=await J('people()');
 const klick=async s=>{await pg.evaluate(s=>{window.__d('A.user=A.touch=Date.now()');const e=document.querySelector(s);if(!e)throw new Error('saknas '+s);e.scrollIntoView({block:'center'});e.click()},s);await h.idle(650)};
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{o.pott=1;o.shared=[{id:'h',name:'Hyra',amount:14000,period:'månad'},{id:'el',name:'El',amount:900,period:'månad'}];
   o.personal={[ps[0]]:[{id:'c0',name:'CSN',amount:1450,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],[ps[1]]:[{id:'c1',name:'CSN',amount:1100,period:'månad'}]};
   o.spar=[{id:'p0',name:'Privat pension',amount:1000,typ:'pension',who:ps[0]},{id:'a1',name:'Avanza ISK',amount:1500,typ:'avanza',who:ps[0],mal:1500},{id:'a2',name:'Avanza KF',amount:500,typ:'avanza',who:ps[0]},
    {id:'l1',name:'Lysa',amount:600,typ:'lysa',who:ps[1],mal:800},{id:'a3',name:'Avanza Cornelia',amount:1000,typ:'avanza',who:ps[1],mal:1500},{id:'b0',name:'Buffert',amount:1000,typ:'buffert',who:'shared',mal:2000}];
   o.sparOrd=['buffert','avanza','lysa'];o.matM={[m]:7000};o.mpM={[m]:{[ps[0]]:1000,[ps[1]]:1000}};delete o.bud;return o});return 1})()`);
 await h.waitFlush();
 await klick('[data-act="nav"][data-id="hemmet"]');await klick('.hem-kort button[data-id="ekonomi"]');
 if(await pg.locator('.pin').count())for(const k of '1912')await klick('[data-act="pin"][data-id="'+k+'"]');
 // lekpengen: Henrik har 1000 i lekpeng men CSN och mobil på den → minus, och raderna förklarar varför
 const B=await J('budNu(thisMonth())');console.log('LEK',JSON.stringify(B.lek));assert.ok(B.lek[ps[0]]<0);
 await klick('[data-act="ekoX"][data-id="lek"]');assert.equal(await pg.locator('[data-act="ekoX"][data-id="lek|'+ps[0]+'"] .ek-varn').count(),1);
 await klick('[data-act="ekoX"][data-id="lek|'+ps[0]+'"]');const lr=await pg.evaluate(k=>[...document.querySelector('[data-id="'+k+'"]').nextElementSibling.querySelectorAll('.kh-r')].map(e=>e.innerText.replace(/\s+/g,' ').trim()),'lek|'+ps[0]);console.log('LEKRADER',JSON.stringify(lr));
 assert.ok(/^CSN −1 450/.test(lr[0])&&lr.some(t=>/^Kvar −749/.test(t)),'utfällt under personen');assert.equal(await pg.locator('button.ek-fel[data-act="ekoMp"]').count(),1);
 await klick('[data-act="ekoX"][data-id="lek|'+ps[0]+'"] .val[data-act="ekoMp"]');assert.ok(await rd(`!!S.ekoX['lek|${ps[0]}']`),'beloppet fäller inte ihop');assert.equal(await rd('S.sheet'),'mpeng');
 const rader=await pg.evaluate(()=>[...document.querySelectorAll('#overlay .cell')].map(e=>e.innerText.replace(/\s+/g,' ').trim()));console.log('RADER',JSON.stringify(rader));
 assert.ok(rader.some(t=>/^CSN −1 450/.test(t))&&rader.some(t=>/^Kvar −749/.test(t))&&!rader.some(t=>/pension|Avanza/.test(t))&&await pg.locator('#overlay input[name^="p"]:not([type=hidden])').count()===1,'lekpengens blad');
 await h.shot('sm-1e-lekblad');await rd('(S.sheet=null,render(),1)');await h.idle(400);await klick('.kh-d0 .val[data-act="ekoMat"]');assert.equal(await rd('S.sheet'),'matb','beloppet öppnar mat');assert.ok(!(await rd('(S.ekoX||{}).mat')),'fälls inte ut');await pg.evaluate(()=>bladStang?bladStang():0).catch(()=>{});await rd('(S.sheet=null,render(),1)');await h.idle(500);
 // fasta privata utgifter som lekpengen betalar står gråa under Fasta, utanför summan
 await klick('[data-act="ekoX"][data-id="fasta"]');await klick('[data-act="ekoX"][data-id="fasta|'+ps[0]+'"]');
 assert.equal(await pg.locator('.kh-gra').count(),0,'inga gråa dubbletter');const fr=await pg.evaluate(k=>[...document.querySelector('[data-id="'+k+'"]').nextElementSibling.querySelectorAll('.kh-r')].map(e=>e.innerText.replace(/\s+/g,' ').trim()),'fasta|'+ps[0]);console.log('FASTA',JSON.stringify(fr));assert.ok(!fr.some(t=>/^CSN/.test(t))&&fr.some(t=>/^Betalas med lekpeng$/.test(t)),'länk till lekpengen');
 await h.shot('sm-1c-fasta-gra');await klick('[data-act="ekoTillLek"][data-id="'+ps[0]+'"]');await h.idle(800);assert.equal(await rd(`!!S.ekoX['lek|${ps[0]}']`),true);await rd('(S.sheet=null,render(),1)');await h.idle(500);
 // varje utgift syns en gång: CSN står inte under Fasta utgifter, summan går ihop med inkomsten
 const Bs=await J('budNu(thisMonth())');assert.ok(!Bs.kost[ps[0]].some(x=>x.id==='c0'),'CSN dubbelt');assert.equal(Math.round(Bs.fasta+Bs.mh+Bs.spar+Bs.lekT+Bs.kvar),59000);
 await pg.evaluate(k=>document.querySelector('[data-id="'+k+'"]').scrollIntoView({block:'start'}),'lek');await pg.evaluate(()=>scrollBy(0,-80));await h.idle(400);
 await h.shot('sm-1-lekpeng');
 // gymmet/CSN dras från Henriks konto men betalas ur potten: lekpengen växer med beloppet
 await rd(`(ACT.ekoPottVal('${ps[0]}'),1)`);await h.idle(500);assert.equal(await rd('S.sheet'),'pottval');await h.shot('sm-1b-ur-potten');
 await pg.evaluate(()=>document.querySelector('#overlay input[name="g_c0"]').click());await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);await h.waitFlush();
 assert.equal(await rd(`ekoList('${ps[0]}').find(x=>x.id==='c0').gem`),1);
 const B2=await J('budNu(thisMonth())');/* avrundningen på lekpengens konto följer med, högst 100 kr + buffert */assert.ok(Math.abs(B2.lek[ps[0]]-B.lek[ps[0]]-1450)<=150,'CSN räknas fortfarande på lekpengen');
 // utgiftens blad: Dras från och Betalas med var för sig (Henrik 21/12, Hallon = Henriks konto, potten)
 await rd(`(ACT.ekoCost('m0',{dataset:{list:'${ps[0]}'}}),1)`);await h.idle(600);
 const syns=await pg.evaluate(()=>[...document.querySelectorAll('#overlay .bm')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.dataset.k));assert.deepEqual(syns,[ps[0]],'fel Betalas med syns: '+syns);
 await h.shot('sm-0-utgift');
 await pg.evaluate(p=>document.querySelector('#overlay .bm[data-k="'+p+'"] input[value="potten"]').click(),ps[0]);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 if(await rd('S.sheet')==='ov')await rd('ACT.ovLater()');await h.idle(300);
 const m0=await J(`ekoList('${ps[0]}').find(x=>x.id==='m0')`);assert.ok(m0&&m0.gem===1,'Mobil betalas inte ur potten: '+JSON.stringify(m0));
 // flytta till gemensamma kontot men på Henriks lekpeng
 await rd(`(ACT.ekoCost('el',{dataset:{list:'shared'}}),1)`);await h.idle(600);
 await pg.evaluate(p=>document.querySelector('#overlay .bm[data-k="shared"] input[value="'+p+'"]').click(),ps[0]);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 if(await rd('S.sheet')==='ov')await rd('ACT.ovLater()');await h.idle(300);
 assert.equal(await rd(`ekoList('shared').find(x=>x.id==='el').pmp`),ps[0]);
 await rd(`(updJSON('ekonomi',{},o=>{o.shared=o.shared.map(x=>{const y=Object.assign({},x);delete y.pmp;return y});o.personal['${ps[0]}']=o.personal['${ps[0]}'].map(x=>{const y=Object.assign({},x);delete y.gem;return y});return o}),1)`);await h.idle(300);
 // förslaget: pension låst, typerna i ordning, Avanza (båda) fylls till målen innan Lysa
 const F=await J('budForslag(thisMonth())');console.log('F',JSON.stringify({fri:F.fri,pot:F.pot,konto:F.konto,over:F.malOver,las:F.las}));
 assert.equal(F.konto.p0,undefined,'pensionen ändrades');assert.equal(F.las,1000);
 assert.deepEqual([F.konto.b0,F.konto.a1,F.konto.a3,F.konto.l1],[2000,1500,1500,800]);
 // lite pengar: Avanza delas efter målen när det inte räcker
 await rd(`(updJSON('ekonomi',{},o=>{o.bud={spar:10,lek:50,del:'lika'};return o}),1)`);const Fl=await J('budForslag(thisMonth())');console.log('LITE',Fl.pot,JSON.stringify(Fl.konto));
 assert.ok(Fl.konto.b0===2000&&Fl.konto.a1===Fl.konto.a3&&Fl.konto.a1<1500&&!Fl.konto.l1,'Avanza delas inte lika');
 await rd(`(updJSON('ekonomi',{},o=>{delete o.bud;return o}),1)`);await h.idle(300);
 // Spar: konton per ägare (Henrik 23/12); typernas ordning med draghandtag i Prioritet, Pension först med lås
 await klick('[data-act="ekoX"][data-id="spar"]');
 const barn=k=>pg.evaluate(k=>[...document.querySelector('[data-act="ekoX"][data-id="'+k+'"]').nextElementSibling.querySelectorAll(':scope>.kh-r,:scope>.sp-item>.kh-r')].map(e=>e.innerText.replace(/\s+/g,' ').trim()),k);
 const ag=await barn('spar');console.log('AGARE',JSON.stringify(ag));assert.deepEqual(ag.map(t=>t.replace(/ [\d ]+kr$/,'')),['Gemensamt','Henrik','Cornelia','Prioritet']);
 await klick('[data-act="ekoX"][data-id="spar|'+ps[0]+'"]');await klick('[data-act="ekoX"][data-id="spar|'+ps[1]+'"]');
 const a0=await barn('spar|'+ps[0]),a1=await barn('spar|'+ps[1]);console.log('KONTON',JSON.stringify([a0,a1]));
 assert.ok(/^Privat pension/.test(a0[0])&&a0.some(t=>/^Avanza ISK/.test(t))&&!a0.some(t=>/Cornelia|Lysa/.test(t))&&a1.some(t=>/^Lysa/.test(t))&&a1.some(t=>/^Avanza Cornelia/.test(t)),'fel ägare');
 await pg.evaluate(()=>{document.querySelector('[data-id="spar"]').scrollIntoView({block:'start'});scrollBy(0,-90)});await h.idle(400);await h.shot('sm-2a-agare');
 await klick('[data-act="ekoX"][data-id="spar|prio"]');assert.deepEqual(await barn('spar|prio'),['Pension','Buffert','Avanza','Lysa']);
 await pg.evaluate(()=>{document.querySelector('[data-id="spar"]').scrollIntoView({block:'start'});scrollBy(0,-90)});await h.idle(400);
 await pg.evaluate(()=>{document.querySelector('[data-id="spar|prio"]').scrollIntoView({block:'start'});scrollBy(0,-200)});await h.idle(400);
 await h.shot('sm-2-spar');
 // dra Lysa överst (förbi Avanza och Buffert)
 const g=await pg.locator('.sp-item[data-typ="lysa"] [data-sp-grip]').boundingBox();
 await pg.mouse.move(g.x+g.width/2,g.y+g.height/2);await pg.mouse.down();
 for(let i=1;i<=36;i++){await pg.mouse.move(g.x+g.width/2,g.y+g.height/2-i*14);await pg.waitForTimeout(16);if(i===10)await h.shot('sm-2b-drar')}
 await pg.mouse.up();await h.idle(700);await h.waitFlush();
 console.log('ORD',JSON.stringify(await J('ekoData().sparOrd')));
 assert.equal((await J('sparTypOrd()'))[0],'lysa','Lysa flyttades inte först');
 const F3=await J('budForslag(thisMonth())');assert.equal(F3.konto.l1,800);
 // sätt en målsumma på Avanza KF
 await klick('[data-act="ekoSpar"][data-id="a2"]');await pg.fill('#overlay input[name="mal"]','300');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);
 assert.equal(await rd(`sparAlla().find(x=>x.id==='a2').mal`),300);
 const F2=await J('budForslag(thisMonth())');assert.ok(F2.konto.a2<=300);
 await rd('(ACT.budForslag(),1)');await h.idle(500);assert.equal(await rd('S.sheet'),'budf');
 // ta bort ett konto från kontots blad
 await klick('[data-act="sheetClose"]').catch(()=>{});await rd('(closeSheets(),1)');await h.idle(300);await rd("(ACT.ekoSpar('a2',{dataset:{}}),1)");await h.idle(500);await klick('#overlay [data-act="sparDel"]');await h.waitFlush();
 const kvar=await J("sparAlla().map(x=>x.id)");if(kvar.includes('a2'))throw new Error('kontot togs inte bort');
 console.log('PASS eko-sparmal')};
