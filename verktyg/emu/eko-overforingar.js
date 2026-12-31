const assert=require('node:assert/strict');
// Överföringar i Gemensam (Henrik 23/12 em): överföringskorten överst, kontolistan med bockar under, tryck på en summa visar posterna
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s),J=async s=>JSON.parse(await rd('JSON.stringify('+s+')')),ps=await J('people()');
 const klick=async s=>{await pg.evaluate(s=>{window.__d('A.user=A.touch=Date.now()');const e=document.querySelector(s);if(!e)throw new Error('saknas '+s);e.scrollIntoView({block:'center'});e.click()},s);await h.idle(650)};
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{o.pott=1;o.shared=[{id:'h',name:'Hyra',amount:14000,period:'månad'},{id:'el',name:'El',amount:900,period:'månad'}];
   o.personal={[ps[0]]:[{id:'c0',name:'CSN',amount:1450,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],[ps[1]]:[{id:'c1',name:'CSN',amount:1100,period:'månad'}]};
   o.spar=[{id:'p0',name:'Privat pension',amount:1000,typ:'pension',who:ps[0]},{id:'a1',name:'Avanza ISK',amount:1500,typ:'avanza',who:ps[0],mal:1500},{id:'a2',name:'Avanza KF',amount:500,typ:'avanza',who:ps[0]},
    {id:'l1',name:'Lysa',amount:600,typ:'lysa',who:ps[1],mal:800},{id:'a3',name:'Avanza Cornelia',amount:1000,typ:'avanza',who:ps[1],mal:1500},{id:'b0',name:'Buffert',amount:1000,typ:'buffert',who:'shared',mal:2000}];
   o.sparOrd=['buffert','avanza','lysa'];o.matM={[m]:7000};o.mpM={[m]:{[ps[0]]:3000,[ps[1]]:3000}};delete o.bud;return o});return 1})()`);
 await h.waitFlush();
 await klick('[data-act="nav"][data-id="hemmet"]');await klick('.hem-kort button[data-id="ekonomi"]');
 await rd("(ACT.ekoSida('over'),1)");await h.idle(800);assert.equal(await pg.locator('#main .ek-hero.fd').count(),1,'Överföringar är samma vy som Ekonomi');await h.shot('over-0');
 const m=await rd('thisMonth()'),konton=async()=>(await J(`ovKonton(pottCalc('${m}'),'${m}')`)).map(x=>[x.k,x.v,x.d]),ant=()=>rd(`ovGora('${m}').length`),upp=x=>Math.ceil(x*1.02/100-1e-9)*100;
 // allt som lämnar potten finns på exakt ett konto; avrundningen gäller varje konto för fasta utgifter, även det lekpengen betalar
 const K=await konton(),B=await J('budNu(thisMonth())');console.log('KONTON',JSON.stringify(K));
 assert.equal(K.filter(x=>!/^lf/.test(x[0])).reduce((a,x)=>a+x[1],0),59000-B.kvar,'kontona går inte ihop med budgeten');
 const v=Object.fromEntries(K);assert.equal(v['fasta|shared'],upp(14900));assert.equal(v['lf|'+ps[0]+'|'+ps[0]],upp(1749));assert.equal(v['lf|'+ps[1]+'|'+ps[1]],upp(1100));assert.equal(v['fasta|'+ps[0]],undefined);assert.equal(v['lek|'+ps[0]],3000,'hela lekpengen förs över');assert.equal(v['lek|'+ps[1]],3000);
 // en utgift ur potten och en ur lekpengen på samma konto blir två överföringar, aldrig en totalsumma (Henrik 23/12 kväll)
 {await rd(`(updJSON('ekonomi',{},o=>{o.personal['${ps[0]}'].find(x=>x.id==='m0').gem=1;o.shared.find(x=>x.id==='el').pmp='${ps[1]}';return o}),render(),1)`);await h.waitFlush();const w=Object.fromEntries(await konton()),B2=await J('budNu(thisMonth())');console.log('DELAT',JSON.stringify(w));
  assert.equal(w['fasta|'+ps[0]],upp(299));assert.equal(w['lf|'+ps[0]+'|'+ps[0]],upp(1450));assert.equal(w['fasta|shared'],upp(14000));assert.equal(w['lf|'+ps[1]+'|shared'],upp(900));assert.equal(Math.round(Object.entries(w).filter(x=>!/^lf/.test(x[0])).reduce((a,x)=>a+x[1],0)),Math.round(59000-B2.kvar));
  const rr=await pg.evaluate(()=>[...document.querySelectorAll('.ovl-r')].map(e=>e.innerText.replace(/\s+/g,' ')).filter(t=>/^Fasta/.test(t)));console.log('RADER',JSON.stringify(rr));assert.ok(rr.some(t=>/ur potten 400 kr/.test(t))&&rr.some(t=>/ur lekpengen 1 500 kr/.test(t)));
  await pg.evaluate(()=>{document.querySelectorAll('.ovl-h')[1].scrollIntoView({block:'start'});scrollBy(0,-70)});await h.idle(300);await h.shot('over-delat');
  // raderna under Lekpeng hänvisar till rätt överföring: den fälls ut och syns (Henrik 23/12 kväll)
  for(const [p,mal,namn] of [[ps[0],'lf|'+ps[0]+'|'+ps[0],'Egna fasta utgifter'],[ps[1],'lf|'+ps[1]+'|shared','Gemensamma fasta utgifter'],[ps[1],'lf|'+ps[1]+'|'+ps[1],'Egna fasta utgifter']]){await rd("(S.ekoX={'ov|lek|"+p+"':true},render(),1)");await h.idle(400);
   const l=pg.locator('.ovl-u[data-act="ovTill"][data-id="'+mal+'"]');assert.ok((await l.innerText()).includes(namn));assert.equal((await l.innerText()).replace(/\D/g,''),String(w[mal]));await l.click();await h.idle(p===ps[0]?700:900);
   const q=await pg.evaluate(k=>{const e=[...document.querySelectorAll('.ovl-i')].find(e=>e.dataset.id==='ov|'+k),b=e.getBoundingClientRect();return[e.getAttribute('aria-expanded'),b.top>60&&b.bottom<innerHeight-90,document.activeElement===e,!e.nextElementSibling.hidden]},mal);assert.deepEqual(q,['true',true,true,true],mal);if(p===ps[0])await h.shot('over-hanvisning')}
  await rd("(S.ekoX={},render(),1)");await h.idle(300);
  await rd(`(updJSON('ekonomi',{},o=>{delete o.personal['${ps[0]}'].find(x=>x.id==='m0').gem;delete o.shared.find(x=>x.id==='el').pmp;return o}),render(),1)`);await h.waitFlush()}assert.equal(v['spar|a1'],1500);
 assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('.ovl-h')].map(e=>e.innerText.split('\n')[0].trim())),['Gemensamt','Henrik','Cornelia']);assert.equal(await pg.locator('.ovl-b').count(),K.length);
 assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('.ovl-i b,.kbu-k b')].filter(b=>b.scrollWidth>b.clientWidth).map(e=>e.innerText)),[],'text klipps');
 // tryck på summan: posterna i bladet blir summan
 const tal=t=>Number(t.replace(/[^\d−]/g,'').replace('−','-')),blad=async n=>{const b=await pg.evaluate(()=>[document.querySelector('.ovk-s b').innerText,[...document.querySelectorAll('#overlay .group:first-of-type .val,#overlay .ovk-s+.group .val')].map(e=>e.innerText)]);assert.equal(b[1].reduce((a,t)=>a+tal(t),0),tal(b[0]),n+' summerar inte '+JSON.stringify(b));return b};
 await klick('.kbu-s');assert.equal((await blad('kortet'))[0].replace(/\D/g,''),String(K[0][1]));assert.ok(/Hyra[\s\S]*Avrundning/.test(await pg.locator('#overlay').innerText()));await h.shot('over-poster');await klick('#overlay .tb.strong');
 for(const k of K){await rd("(ACT.ovKonto('"+k[0]+"'),1)");await h.idle(400);await blad(k[0]);if(k[0]==='lek|'+ps[0])await h.shot('over-lek');await klick('#overlay .tb.strong')}
 // räkningarna från samma konto går ihop till Betalkontot; kvartalsräkningar har egna kort (Henrik 31/12)
 {const b=await J('ovBet(thisMonth())');console.log('RAKNINGAR',JSON.stringify(b.map(x=>[x.k,x.v,x.K.length,x.dr])));assert.deepEqual(b.map(x=>[x.k,x.v,x.K.length]),[['bet|shared',14900,2],['bet|'+ps[0],1749,2],['bet|'+ps[1],1100,1]]);
  await rd("(ACT.ovKonto('bet|shared'),1)");await h.idle(500);await blad('räkningarna');assert.ok(/Hyra[\s\S]*El/.test(await pg.locator('#overlay').innerText())&&!/Avrundning/.test(await pg.locator('#overlay').innerText()));await h.shot('over-rakningar');await klick('#overlay .tb.strong');
  await rd("(ACT.ekoCost('h',{dataset:{list:'shared'}}),1)");await h.idle(500);assert.ok(/Överförs ihop\s*2 räkningar/.test(await pg.locator('#overlay').innerText()));await pg.locator('#overlay [data-act="ovKonto"]').scrollIntoViewIfNeeded();await h.shot('over-utgiftsblad');await rd('(closeSheets(),1)');await h.idle(400);
  await rd("(updJSON('ekonomi',{},o=>{o.shared.push({id:'kv',name:'Vatten',amount:900,period:'kvartal'});return o}),render(),1)");await h.waitFlush();const g=await J('ovGora(thisMonth()).filter(x=>x.id||x.bet).map(x=>[x.k,x.v])');assert.ok(g.some(x=>x[0]==='c|shared|kv'&&x[1]===900)&&g.some(x=>x[0]==='bet|shared'&&x[1]===14900));assert.deepEqual(await J("ovSakn('shared').map(x=>x.id)"),['kv','bet']);
  await rd("(updJSON('ekonomi',{},o=>{o.shared=o.shared.filter(x=>x.id!=='kv');return o}),render(),1)");await h.waitFlush();await h.idle(300)}
 // korten: Klar bockar av i listan, Ångra tar tillbaka, Hoppa över lägger kortet sist
 const n0=await ant(),me=await rd('S.me');assert.equal(n0,K.length+3,'ett kort per konto till Betalkontot');const pos=()=>pg.locator('.kbu-t b').innerText(),bock=k=>pg.locator('.ovl-b[data-id="'+k+'"]').getAttribute('aria-checked');
 assert.equal(await pos(),'1 av '+n0);assert.equal(await bock(K[0][0]),'false');await klick('.kbu-d');await h.waitFlush();assert.equal(await bock(K[0][0]),'true');assert.equal(await ant(),n0-1);assert.equal(await pos(),'2 av '+n0);assert.equal(await pg.locator('.kbu-ko').count(),1,'kortet ligger kvar');
 await klick('.kbu-t [data-act="ovgAngra"]');await h.waitFlush();assert.equal(await bock(K[0][0]),'false','Ångra återställer inte');
 const nasta=()=>pg.locator('.kbu-d').getAttribute('data-id'),k1=await nasta();await klick('.kbu-t [data-act="ovgHopp"]');assert.notEqual(await nasta(),k1);assert.equal(await ant(),n0);
 // svep åt vänster = hoppa över; ett kort svep fjädrar tillbaka
 {const cdp=await pg.context().newCDPSession(pg),T=(type,q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]}),svep=async d=>{await pg.evaluate(()=>scrollTo(0,0));await h.idle(200);const b=await pg.locator('.kbu-ko').boundingBox(),x=b.x+b.width*.7,y=b.y+30;await T('touchStart',{x,y});for(let i=1;i<=8;i++){await T('touchMove',{x:x-d*i/8,y});await pg.waitForTimeout(16)}await T('touchEnd');await h.idle(700)};
  const a=await nasta();await svep(40);assert.equal(await nasta(),a,'kort svep hoppade över');await svep(160);assert.notEqual(await nasta(),a,'svep hoppade inte över');assert.equal(await ant(),n0);}
 // bocken i listan gör samma sak åt båda hållen
 await klick('.ovl-b[data-id="mat"]');await h.waitFlush();assert.equal(await bock('mat'),'true');await klick('.ovl-b[data-id="mat"]');await h.waitFlush();assert.equal(await bock('mat'),'false');for(const k of ['mat','spar|b0','lf|'+ps[0]+'|'+ps[0]])await klick('.ovl-b[data-id="'+k+'"]');await h.waitFlush();await pg.evaluate(()=>scrollTo(0,0));await h.idle(500);await h.shot('over-delvis');
 // resten; en utgift dras från kontot för fasta utgifter till Betalkontot. Det överhoppade kommer sist
 let sett=0,sist='',nt=0;const andra=ps.includes(me)?ps.find(p=>p!==me):'';for(let i=0;i<40&&await pg.locator('.kbu-d').count();i++){const kt=await pg.locator('.kbu-d').innerText(),ag=(await pg.locator('.kbu-ko').innerText()).includes('Cornelia');if(kt==='Skicka igen')break;assert.equal(kt,ag&&andra==='Cornelia'?'Skicka notis':'Klar');if(kt==='Skicka notis'&&!nt++){await pg.evaluate(()=>scrollBy(0,document.querySelector('.kbu').getBoundingClientRect().top-90));await h.idle(300);await h.shot('over-notis')}if(!sett&&/Betalkontot/.test(await pg.locator('.kbu-ko').innerText())){sett=1;await h.shot('over-utgift')}sist=await nasta();await klick('.kbu-d')}
 await h.waitFlush();assert.ok(sett,'utgifternas överföringar saknas');
 // den andras kort: Klar finns inte, notisen sparas en gång per kort och kortet väntar sist tills den andra är klar (Henrik 23/12 kväll)
 if(andra){assert.ok(nt>1);assert.equal(await ant(),nt);assert.equal(await pg.locator('[data-act="ovgKlar"]').count(),0);await h.shot('over-notis-skickad');assert.ok(/Notis skickad kl\./.test(await pg.locator('.kbu-s').innerText()));
  const N=await J('ekoData().ovN');console.log('NOTIS',JSON.stringify(N));assert.equal(Object.keys(N).length,nt);assert.ok(Object.values(N).every(x=>x.vem===andra&&x.av===me));assert.ok(/^💸 För över 3.000 kr till Lekpeng$/.test(N['lek|'+andra].ti));
  // varje rad som inte är bockad har ett kort, även det som går ur den andras lekpeng (Henrik 24/12)
  assert.ok(/^Från Lekpeng/.test(N['lf|'+andra+'|'+andra].tx));assert.equal(await pg.locator('.ovl-b[aria-checked="false"]').count(),nt-1);assert.ok(/till Betalkontot$/.test(N['bet|'+andra].ti)&&/^Från Fasta utgifter/.test(N['bet|'+andra].tx));
  assert.equal(await rd("ovAnnan({o:'shared',fr:'"+andra+"'})"),true);
  const pl=await J("(()=>{PUSHV=2;const a=pushPlan();PUSHV=0;pushPlanTick.ok=0;const b=pushPlan();pushPlanTick.ok=1;const c=pushPlan();return{a:a.filter(x=>/^ov-/.test(x.id)),b:b.filter(x=>/^ov-/.test(x.id)).length,c:c.filter(x=>/^ov-/.test(x.id)),len:new TextEncoder().encode(JSON.stringify({plan:a})).length}})()");console.log('PLAN',pl.len,JSON.stringify(pl.a[0]),JSON.stringify(pl.c[0]));
  assert.equal(pl.a.length,nt);assert.ok(pl.a.every(x=>x.vem===andra&&x.typ==='att'&&x.url==='./#ekonomi'));assert.equal(pl.b,0,'planen skickas till alla innan tjänstens version är känd');assert.ok(pl.c.every(x=>x.titel.startsWith(andra+': ')));assert.ok(pl.len<8000);
  // hennes telefon: samma kort har Klar
  await rd("(S.me='"+andra+"',render(),1)");await h.idle(500);assert.ok(await pg.locator('.kbu-d').innerText()==='Klar');await rd("(S.me='"+me+"',render(),1)");await h.idle(400);
  for(const k of Object.keys(N))if(/^bet/.test(k))await rd("(ovgSatt({k:'"+k+"'},ovgVal(ovBet(thisMonth()).find(x=>x.k==='"+k+"'))),render(),1)");else await klick('.ovl-b[data-id="'+k+'"]');await h.waitFlush();await h.idle(400)}else assert.equal(sist,k1);
 assert.equal(await ant(),0);assert.equal(await pg.locator('.kbu').count(),0,'korten ska försvinna');assert.equal(await pg.locator('.ovl-b[aria-checked="false"]').count(),0);await pg.evaluate(()=>scrollTo(0,0));await h.shot('over-klart');
 // ändras ett belopp kommer kortet tillbaka med det gamla beloppet
 await rd(`(updJSON('ekonomi',{},o=>{o.spar=o.spar.map(x=>x.id==='a1'?Object.assign({},x,{amount:2000}):x);return o}),render(),1)`);await h.waitFlush();await h.idle(400);
 assert.equal(await ant(),1);assert.ok(/Ändra från 1.500 kr/.test(await pg.locator('.kbu-s').innerText()));assert.ok(/Ändra från 1.500 kr/.test(await pg.locator('.ovl-r:has([data-act="ekoSpar"][data-id="a1"])').innerText()));
 // avrundningen tar aldrig mer än det som är kvar av lekpengen
 await rd(`(updJSON('ekonomi',{},o=>{o.mpM={[thisMonth()]:{[people()[0]]:1760,[people()[1]]:1760}};return o}),1)`);const T=await J('pottCalc(thisMonth()).per');assert.equal(Math.round(T[0].avr),11);assert.equal(Math.round(T[0].kvar),0);await rd(`(updJSON('ekonomi',{},o=>{o.mpM={[thisMonth()]:{[people()[0]]:3000,[people()[1]]:3000}};return o}),render(),1)`);await h.waitFlush();
 console.log('PASS eko-overforingar')};
