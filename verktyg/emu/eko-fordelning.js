const assert=require('node:assert/strict');
// Fördelning i procent och överföringsdatum i Överföringar (Henrik 23/12)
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
 await klick('.ek-r[data-id="over"]');await h.idle(500);await h.shot('fd-1-start');
 const kort=()=>pg.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.fd-l>*')].map(e=>[e.dataset.k,[parseInt(e.querySelector('b').textContent),Number(e.querySelector('em').textContent.replace(/[^\d−]/g,'').replace('−','-'))]])));
 const B0=await J('budNu(thisMonth())'),k0=await kort(),fri=B0.ofo+B0.spar+B0.lekT+B0.kvar;console.log('START',JSON.stringify(k0));
 assert.equal(k0.ofo[1],2000);assert.equal(k0.spar[1],5600);assert.equal(k0.lek[1],6000);assert.equal(Object.values(k0).reduce((a,x)=>a+x[0],0),100);assert.ok(await pg.locator('.fd-k').isHidden());
 const dra=async(i,pct)=>{const b=await pg.locator('.fd-b').boundingBox(),g=await pg.locator('[data-fd-grip="'+i+'"]').boundingBox(),x=g.x+g.width/2,y=g.y+g.height/2;await pg.mouse.move(x,y);await pg.mouse.down();for(let n=1;n<=8;n++)await pg.mouse.move(x+pct/100*b.width*n/8,y);await pg.mouse.up();await h.idle(400)};
 // dra gränsen mellan spar och lekpeng: bara de två ändras, inget sparas före Använd
 await dra(1,8);const k1=await kort();console.log('DRAGEN',JSON.stringify(k1));assert.equal(k1.spar[0],k0.spar[0]+8);assert.equal(k1.lek[0],k0.lek[0]-8);assert.deepEqual(k1.ofo,k0.ofo);assert.equal(Math.round(Object.values(k1).reduce((a,x)=>a+x[1],0)),Math.round(fri));
 assert.equal((await J('budNu(thisMonth())')).lekT,6000);assert.ok(await pg.locator('.fd-k').isVisible());await h.shot('fd-2-dragen');
 await klick('[data-act="fdAngra"]');assert.deepEqual(await kort(),k0);
 await dra(2,10);const k2=await kort();await klick('[data-act="fdAnvand"]');await h.waitFlush();const B1=await J('budNu(thisMonth())');console.log('ANVAND',JSON.stringify([k2,B1.lekB,B1.spar,B1.ofo,B1.kvar]));
 assert.equal(B1.lekT,k2.lek[1]);assert.equal(B1.lekB[ps[0]],B1.lekB[ps[1]],'lekpengen ska vara lika');assert.equal(B1.spar,5600,'sparet rördes inte');assert.equal(B1.ofo,2000);assert.equal(Math.round(B1.fasta+B1.mh+B1.ofo+B1.spar+B1.lekT+B1.kvar),59000);
 assert.ok(await pg.locator('.fd-k').isHidden());
 // datum: gruppen visar spannet, raderna sitt eget när de skiljer sig
 const dt=k=>pg.evaluate(k=>{const b=document.querySelector('.kh-ov [data-act="ekoX"][data-id="'+k+'"]'),t=e=>e.querySelector('.kh-dt')?.textContent||'';return[t(b),[...b.nextElementSibling.querySelectorAll(':scope>.kh-r')].map(t)]},k);
 const D=[await dt('ov|shared'),await dt('ov|'+ps[0]),await dt('ov|lek:'+ps[1]),await dt('ov|spar|'+ps[0])];console.log('DATUM',JSON.stringify(D));
 assert.deepEqual(D[0],['25–27 okt',['27 okt','25 okt','','']]);assert.equal(D[1][0],'28 okt');assert.ok(D[1][1].every(x=>!x));assert.equal(D[2][0],'28 okt');assert.equal(D[3][0],'26–28 okt');
 // ändra dagen för lekpengen i bladet
 await rd(`(ACT.ekoMp('${ps[1]}'),1)`);await h.idle(500);await pg.fill('#overlay input[name="td"]','25');await h.shot('fd-3-blad');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 assert.equal((await dt('ov|lek:'+ps[1]))[0],'25 okt');assert.equal((await J('budNu(thisMonth())')).lekT,B1.lekT);
 await klick('.kh-ov [data-act="ekoX"][data-id="ov|shared"]');await h.idle(3500);await h.shot('fd-4-utfallt');
 await rd(`(ACT.ekoSida(null),1)`);await h.idle(300);await rd(`(ACT.ekoSida('over'),1)`);await h.idle(500); // tryck på en andel och skriv procenten: tar från Kvar, de andra rörs inte, för mycket går inte
 {const f=await kort();await klick('.fd-l [data-act="fdAndel"][data-id="spar"]');assert.equal(await rd('S.sheet'),'andel');assert.ok(await pg.evaluate(()=>document.activeElement.name==='p'),'fältet är inte markerat');await h.shot('fd-7-andel');
  const klar=async v=>{await pg.fill('#overlay input[name="p"]',v);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);return rd('S.sheet')};
  assert.equal(await klar('99'),'andel','99 % godtogs');assert.equal(await klar('0'),'andel','under pensionen godtogs');assert.equal(await klar('abc'),'andel');assert.ok(!(await klar('30')));
  const e=await kort();console.log('ANDEL',JSON.stringify([f,e]));assert.equal(e.spar[0],30);assert.equal(e.lek[0],f.lek[0]);assert.equal(e.ofo[0],f.ofo[0]);assert.equal(e.kvar[0],f.kvar[0]+f.spar[0]-30);assert.ok(await pg.locator('.fd-k').isVisible());await h.shot('fd-8-efter');
  await klick('.fd-l [data-act="fdAndel"][data-id="lek"]');await klick('#overlay [data-act="fdSteg"][data-d="1"]');assert.equal(Number(await pg.inputValue('#overlay input[name="p"]')),e.lek[0]+1);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(400);assert.equal((await kort()).lek[0],e.lek[0]+1);
  await klick('[data-act="fdAngra"]')}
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
