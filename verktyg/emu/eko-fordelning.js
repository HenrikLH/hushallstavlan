const assert=require('node:assert/strict');
// Fördelning i kortet Kvar i potten på Ekonomi, och överföringsdatum (Henrik 23/12)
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
 await rd(`(updJSON('onskelista',[],L=>(L||[]).filter(x=>!x.fod).concat([{fod:1,del:[],add:[1,2,3,4,5,6,7,8,9].map(i=>({namn:'Testbarn'+i,datum:'0'+i+'-12',ar:2012+i}))}])),1)`);await h.waitFlush();
 await rd(`(updJSON('ekonomi',{},o=>{o.ofo={hist:[[thisMonth(),2000]],kop:[]};o.personal['${ps[0]}'].find(x=>x.id==='m0').gem=1;o.shared[0].tday='27';o.shared[1].tday='25';o.spar.find(x=>x.id==='a1').tday='26';return o}),1)`);await h.waitFlush();await h.idle(300);
 await pg.evaluate(()=>scrollTo(0,0));const tal=()=>pg.evaluate(()=>Number(document.querySelector('.ek-hero .ek-tal').textContent.replace(/[^\d−]/g,'').replace('−','-')));await h.shot('fd-1-start');
 const kort=()=>pg.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.fd-l>*')].map(e=>[e.dataset.k,[parseInt(e.querySelector('b').textContent),Number(e.querySelector('em').textContent.replace(/[^\d−]/g,'').replace('−','-'))]])));
 const B0=await J('budNu(thisMonth())'),k0=await kort(),fri=B0.ofo+B0.spar+B0.lekT+B0.kvar;console.log('START',JSON.stringify(k0));
 assert.equal(k0.ofo[1],2000);assert.equal(k0.spar[1],5600);assert.equal(k0.lek[1],6000);assert.equal(Object.values(k0).reduce((a,x)=>a+x[0],0),100);assert.ok(await pg.locator('.fd-k').isHidden());
 const dra=async(i,pct)=>{const b=await pg.locator('.fd-b').boundingBox(),g=await pg.locator('[data-fd-grip="'+i+'"]').boundingBox(),x=g.x+g.width/2,y=g.y+g.height/2;await pg.mouse.move(x,y);await pg.mouse.down();for(let n=1;n<=8;n++)await pg.mouse.move(x+pct/100*b.width*n/8,y);await pg.mouse.up();await h.idle(400)};
 // reglaget har kortets hela bredd; linjen ovanför visar hur stor del av inkomsten som är låst
 {const l=await pg.evaluate(()=>{const w=s=>document.querySelector(s).getBoundingClientRect(),a=w('.fd-t i.las'),t=w('.fd-t>div');return{del:a.width/t.width,last:document.querySelector('.fd-las').textContent.replace(/\D/g,''),fri:document.querySelector('.fd-t p span').textContent.replace(/\D/g,''),full:Math.abs(w('.fd-b').width-t.width)<1,hoger:Math.abs(a.right-t.right)<1}});console.log('LAST',JSON.stringify(l));assert.ok(l.full&&l.hoger);assert.ok(Math.abs(l.del-(B0.fasta+B0.mh)/59000)<.02);assert.equal(Number(l.last),Math.round(B0.fasta+B0.mh));assert.equal(Number(l.fri),Math.round(fri))}
 // dra gränsen mellan spar och lekpeng: bara de två ändras, inget sparas före Använd
 await dra(1,8);const k1=await kort();console.log('DRAGEN',JSON.stringify(k1));assert.ok(Math.abs(k1.spar[0]-k0.spar[0]-8)<=1&&Math.abs(k1.lek[0]-k0.lek[0]+8)<=1);assert.equal(k1.lek[1]%200,0);assert.equal(k1.kvar[1],k0.kvar[1],'kvar ändrades av drag mellan spar och lekpeng');assert.deepEqual(k1.ofo,k0.ofo);assert.equal(Math.round(Object.values(k1).reduce((a,x)=>a+x[1],0)),Math.round(fri));
 assert.equal((await J('budNu(thisMonth())')).lekT,6000);assert.ok(await pg.locator('.fd-k').isVisible());await h.shot('fd-2-dragen');
 await klick('[data-act="fdAngra"]');assert.deepEqual(await kort(),k0);assert.ok(await pg.locator('.fd-k').isHidden());
 // Auto: reglaget räknar fram beloppen direkt utan att skriva över de egna; av ger tillbaka dem (Henrik 23/12 em)
 assert.equal(await pg.locator('#main .kh-forslag').count(),0,'förslaget visas två gånger');
 {const pa=()=>pg.evaluate(()=>document.querySelector('.fd-f .switch').checked),raa=()=>J("({s:ekoData().spar,m:ekoData().mpM,o:ekoData().ofo})"),r0=await raa(),a=await J("budAuto(thisMonth())");console.log('AUTO',JSON.stringify(a));
  assert.ok(!(await pa()));assert.ok(/Sparmålen nås inte/.test(await pg.locator('.ek-fel').innerText()));assert.equal(await pg.locator('.fd-l [data-k="spar"] .ek-varn').count(),1,'utropstecknet står inte vid Spar');assert.ok(/1.000 kr till målet/.test(await pg.locator('.ovl-i[data-id="b0"]').innerText()));
  await klick('[data-act="ekoAuto"]');await h.waitFlush();await h.idle(500);const f=await kort();assert.ok(await pa());assert.deepEqual(await raa(),r0,'Auto skrev över de egna beloppen');
  for(const k of ['ofo','spar','lek'])assert.equal(f[k][1],a.v[k],k);assert.equal(a.v.ofo,2000);assert.ok(a.v.lek/2>=Math.max(...a.egna),'lekpengen täcker inte egna utgifter');assert.equal(a.v.spar,1000+a.mal,'målen nås');assert.equal(await tal(),f.kvar[1]);assert.equal(await pg.locator('.ek-fel').count(),0);assert.ok(await pg.locator('.fd-k').isHidden());
  const b=await J('budNu(thisMonth())');assert.equal(b.lekB[ps[0]],b.lekB[ps[1]]);assert.equal(Math.round(b.fasta+b.mh+b.ofo+b.spar+b.lekT+b.kvar),59000);await h.shot('fd-9-auto');
  // en ny utgift: Auto räknar om
  await rd("(updJSON('ekonomi',{},o=>{o.shared.push({id:'xx',name:'Lån',amount:22000,period:'månad'});return o}),render(),1)");await h.idle(400);const g=await J('budNu(thisMonth())');assert.ok(g.kvar>=0&&g.spar+g.lekT<b.spar+b.lekT,'Auto följer inte med');await rd("(updJSON('ekonomi',{},o=>{o.shared=o.shared.filter(x=>x.id!=='xx');return o}),render(),1)");await h.idle(400);
  // dra för hand: reglaget slår av, Ångra slår på det igen, Använd sparar det som syns
  await dra(2,-5);assert.ok(!(await pa()));await klick('[data-act="fdAngra"]');assert.ok(await pa());assert.deepEqual(await kort(),f);
  await klick('[data-act="ekoAuto"]');await h.waitFlush();await h.idle(400);assert.ok(!(await pa()));assert.deepEqual(await kort(),k0,'de egna beloppen kom inte tillbaka');
  await klick('[data-act="ekoAuto"]');await h.idle(500);await dra(2,-5);const d=await kort();await klick('[data-act="fdAnvand"]');await h.waitFlush();await h.idle(300);assert.ok(!(await pa()));assert.deepEqual(await kort(),d,'Använd sparade inte det som syntes');
  // tillbaka till utgångsläget
  await rd("(updJSON('ekonomi',{},o=>{const r="+JSON.stringify(r0).replace(/</g,'')+";o.spar=r.s;o.mpM=r.m;o.ofo=r.o;return o}),render(),1)");await h.waitFlush();await h.idle(400);assert.deepEqual(await kort(),k0)}
 await dra(2,10);const k2=await kort();assert.equal(await tal(),k2.kvar[1],'stora talet följer inte med');await klick('[data-act="fdAnvand"]');await h.waitFlush();const B1=await J('budNu(thisMonth())');console.log('ANVAND',JSON.stringify([k2,B1.lekB,B1.spar,B1.ofo,B1.kvar]));
 assert.equal(B1.lekT,k2.lek[1]);assert.equal(B1.lekB[ps[0]],B1.lekB[ps[1]],'lekpengen ska vara lika');assert.equal(B1.spar,5600,'sparet ändrades');assert.equal(B1.ofo,2000);assert.equal(Math.round(B1.fasta+B1.mh+B1.ofo+B1.spar+B1.lekT+B1.kvar),59000);
 assert.ok(await pg.locator('.fd-k').isHidden());
 // datum per konto; kontot för fasta utgifter fylls på till den tidigaste utgiften
 const dag=async()=>Object.fromEntries((await J("ovKonton(pottCalc(thisMonth()),thisMonth())")).map(x=>[x.k,x.d])),D=await dag();console.log('DATUM',JSON.stringify(D));
 assert.equal(D['fasta|shared'],25);assert.equal(D['fasta|'+ps[0]],28);assert.equal(D['spar|a1'],26);assert.equal(D['lek|'+ps[1]],28);
 // ändra dagen för lekpengen i bladet
 await rd(`(ACT.ekoMp('${ps[1]}'),1)`);await h.idle(500);await pg.fill('#overlay input[name="td"]','25');await h.shot('fd-3-blad');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 assert.equal((await dag())['lek|'+ps[1]],25);assert.equal((await J('budNu(thisMonth())')).lekT,B1.lekT);
 await rd(`(ACT.ekoSida(null),1)`);await h.idle(500);
 // tryck på en andel och skriv procenten: tar från Kvar, de andra rörs inte, för mycket går inte
 {const f=await kort();await klick('.fd-l [data-act="fdAndel"][data-id="spar"]');assert.equal(await rd('S.sheet'),'andel');await h.shot('fd-7-andel');
  const klar=async v=>{await pg.fill('#overlay input[name="p"]',v);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);return rd('S.sheet')};
  assert.equal(await klar('99'),'andel','99 % godtogs');assert.equal(await klar('0'),'andel','under pensionen godtogs');assert.equal(await klar('abc'),'andel');assert.ok(!(await klar('30')));
  const e=await kort();console.log('ANDEL',JSON.stringify([f,e]));assert.equal(e.spar[0],30);assert.equal(e.lek[0],f.lek[0]);assert.equal(e.ofo[0],f.ofo[0]);assert.equal(e.kvar[0],f.kvar[0]+f.spar[0]-30);assert.ok(await pg.locator('.fd-k').isVisible());await h.shot('fd-8-efter');
  await klick('.fd-l [data-act="fdAndel"][data-id="lek"]');await klick('#overlay [data-act="fdSteg"][data-d="1"]');assert.equal(Number(await pg.inputValue('#overlay input[name="p"]')),e.lek[0]+1);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(400);assert.equal((await kort()).lek[0],e.lek[0]+1);
  await klick('[data-act="fdAngra"]');
  // exakta kronor: lekpengen per person och sparet blir precis det man skrev, även efter Använd
  const skriv=async(k,v)=>{await klick('.fd-l [data-act="fdAndel"][data-id="'+k+'"]');await pg.fill('#overlay input[name="b"]',v);if(k==='lek')await h.shot('fd-10-belopp');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);return rd('S.sheet')};
  const g=await kort();assert.ok(!(await skriv('lek','3 333')));assert.equal((await kort()).lek[1],6666);assert.ok(!(await skriv('spar','9 555')));assert.ok(!(await skriv('ofo','1234')));assert.ok(await skriv('spar','90000'));await rd('(closeSheets(),1)');await h.idle(400);
  const e2=await kort();assert.equal(Math.round(e2.ofo[1]+e2.spar[1]+e2.lek[1]+e2.kvar[1]),Math.round(g.ofo[1]+g.spar[1]+g.lek[1]+g.kvar[1]));
  await klick('[data-act="fdAnvand"]');await h.waitFlush();const X2=await J('budNu(thisMonth())');console.log('EXAKT',JSON.stringify([X2.lekB,X2.spar,X2.ofo,X2.kvar]));assert.equal(X2.lekB[ps[0]],3333);assert.equal(X2.lekB[ps[1]],3333);assert.equal(X2.spar,9555);assert.equal(X2.ofo,1234);
  // sänkt spar under målen blir också exakt
  assert.ok(!(await skriv('spar','3 217')));await klick('[data-act="fdAnvand"]');await h.waitFlush();assert.equal((await J('budNu(thisMonth())')).spar,3217)}
 // bladet Spar: ett fält per konto, totalen räknas ihop, Använd sparar exakt det man skrev (Henrik 23/12 kväll)
 {const las=()=>pg.evaluate(()=>[document.querySelector('#overlay input[name="b"]').value,Object.fromEntries([...document.querySelectorAll('#overlay input[data-sk]')].map(i=>[i.dataset.sk,+i.value]))]),sum=o=>Object.values(o).reduce((a,x)=>a+x,0),klar=async()=>{await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);return rd('S.sheet')},opp=async()=>{await klick('.fd-l [data-act="fdAndel"][data-id="spar"]')},konto=async()=>Object.fromEntries((await J('sparList()')).map(x=>[x.id,x.amount]));
  await opp();const a=await las(),k=await konto();console.log('KONTON',JSON.stringify(a));assert.deepEqual(a[1],k);assert.equal(+a[0],sum(k));await h.shot('fd-11-konton');
  // två konton mot varandra: samma total men andra belopp räknas också som en ändring; pensionen går att skriva
  await pg.fill('#overlay input[data-sk="a1"]',String(k.a1+150));await pg.fill('#overlay input[data-sk="p0"]',String(k.p0-150));assert.equal(+(await las())[0],sum(k));assert.ok(!(await klar()));assert.ok(await pg.locator('.fd-k').isVisible(),'Använd syns inte');
  await opp();assert.equal((await las())[1].a1,k.a1+150,'utkastet glömdes');await pg.fill('#overlay input[data-sk="a2"]','777');const c=await las();assert.equal(+c[0],sum(c[1]));assert.ok(!(await klar()));
  // lekpengen dras: sparbeloppen ligger kvar
  await dra(2,4);await klick('[data-act="fdAnvand"]');await h.waitFlush();assert.deepEqual(await konto(),c[1]);assert.equal((await J('budNu(thisMonth())')).spar,sum(c[1]));
  // totalen fördelas på kontona, låsta ligger still, för mycket går inte
  await opp();await pg.fill('#overlay input[name="b"]','4000');const g=await las();console.log('TOTAL',JSON.stringify(g));assert.equal(sum(g[1]),4000);assert.equal(g[1].p0,c[1].p0);await pg.fill('#overlay input[data-sk="a1"]','99999');assert.equal(await klar(),'andel');await pg.fill('#overlay input[data-sk="a1"]','x');assert.equal(await klar(),'andel');await rd('(closeSheets(),1)');await h.idle(400);
  // med Auto på: det skrivna blir egna belopp
  await klick('[data-act="ekoAuto"]');await h.waitFlush();await h.idle(400);await opp();await pg.fill('#overlay input[data-sk="p0"]','1200');const u=await las();assert.ok(!(await klar()));await klick('[data-act="fdAnvand"]');await h.waitFlush();await h.idle(300);assert.deepEqual(await konto(),u[1]);assert.ok(!(await rd('autoPa(thisMonth())')));assert.ok((await J('budNu(thisMonth())')).kvar>=0);
  await rd("(updJSON('ekonomi',{},o=>{o.spar.find(x=>x.id==='p0').amount="+k.p0+";return o}),render(),1)");await h.waitFlush();await h.idle(300)}
 // Fasta utgifter är låsta: hur man än drar blir summan aldrig större än det som är kvar
 const X=await J('budNu(thisMonth())');
 const prov=await J(`(()=>{const m=thisMonth(),ut=[];let n=0;for(const las of [0,1000,9000])for(const ofo of [0,1950,2049])for(const inc of [59000,30050,26000]){
   updJSON('ekonomi',{},o=>{o.spar.find(x=>x.id==='p0').amount=las;o.ofo={hist:[[m,ofo]],kop:[]};return o});updJSON('ekonomi_inkomst',{},o=>{o[m]={[people()[0]]:inc,[people()[1]]:0};return o});
   const N=fdNu(m);if(!(N.fri>0))continue;for(const seq of [[[2,100]],[[0,100],[2,100]],[[1,0],[2,100]],[[0,0],[1,0],[2,100]],[[2,100],[1,100]],[[2,63],[1,47],[0,13]]]){S.fd=null;for(const [i,v] of seq)fdSatt(i,v);const x=fdRakna(m);n++;
    const sum=x.v.ofo+x.v.spar+x.v.lek;if(sum>N.fri+.01&&sum>N.kr0.ofo+N.kr0.spar+N.kr0.lek-.01||x.F&&x.F.kvar<-.01&&las<=N.fri)ut.push({las,ofo,inc,seq,fri:N.fri,v:x.v})}
   for(const R of [{spar:0,lek:100,ofo:0},{spar:0,lek:50,ofo:50},{spar:100,lek:0,ofo:0}]){const F=budForslag(m,Object.assign({del:'lika'},R));n++;if(F.kvar<-.01&&las<=F.fri)ut.push({R,las,inc,kvar:F.kvar})}}
  S.fd=null;return{n,ut}})()`);console.log('GRANSFALL',prov.n,JSON.stringify(prov.ut.slice(0,4)));assert.ok(prov.n>60);assert.equal(prov.ut.length,0,'fördelningen kan bli för stor');
 // redan för stor budget: kortet visar minus i rött, ett drag gör att allt ryms och Använd sparar det
 await rd(`(updJSON('ekonomi',{},o=>{o.spar.find(x=>x.id==='p0').amount=1000;return o}),updJSON('ekonomi_inkomst',{},o=>{o[thisMonth()]={[people()[0]]:33000,[people()[1]]:0};return o}),render(),1)`);await h.waitFlush();await h.idle(400);
 assert.ok((await J('budNu(thisMonth())')).kvar<0,'testet behöver minus');await pg.evaluate(()=>scrollTo(0,0));await h.shot('fd-5-minus');await dra(2,-3);await h.shot('fd-6-ryms');await klick('[data-act="fdAnvand"]');await h.waitFlush();const Bm=await J('budNu(thisMonth())');console.log('MINUS',Bm.kvar,Bm.fasta);assert.ok(Bm.kvar>=0,'fortfarande minus');
 // bladen: för hög lekpeng, övrigt, spar eller mat sparas inte; en sänkning går alltid
 await rd(`(updJSON('ekonomi',{},o=>{o.spar.find(x=>x.id==='p0').amount=1000;o.ofo={hist:[[thisMonth(),2000]],kop:[]};return o}),updJSON('ekonomi_inkomst',{},o=>{o[thisMonth()]={[people()[0]]:32000,[people()[1]]:27000};return o}),render(),1)`);await h.waitFlush();await h.idle(300);
 const prova=async(oppna,falt,v)=>{await rd('('+oppna+',1)');await h.idle(500);await pg.fill('#overlay input[name="'+falt+'"]',v);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(400);const kvar=await rd('S.sheet');await rd('(S.sheet=null,render(),1)');await h.idle(300);return kvar};
 for(const [a,f] of [["ACT.ekoMp()","p0"],["ACT.ekoOfo()","m"],["ACT.ekoSpar('a1')","amount"],["ACT.ekoMat()","b"]]){assert.ok(await prova(a,f,'90000'),a+' sparade för mycket');assert.ok(!(await prova(a,f,'100')),a+' gick inte att sänka')}
 assert.ok((await J('budNu(thisMonth())')).kvar>0);
 console.log('PASS eko-fordelning')};
