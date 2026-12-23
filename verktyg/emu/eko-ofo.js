const assert=require('node:assert/strict');
// Övrigt (Henrik 21–22/12): fast belopp per månad, köp skrivs in, inget saldo; förslaget räknar det som låst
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
 const m=await rd('thisMonth()'),B0=await J('budNu(thisMonth())');
 // utan belopp: posten är en Lägg till-rad
 assert.equal(await pg.locator('.ovl-i[data-act="ekoOfo"]').count(),1,'Övrigt utan belopp');await h.shot('of-0-tom');
 await klick('.ovl-i[data-act="ekoOfo"]');assert.equal(await rd('S.sheet'),'ofo');
 await pg.fill('#overlay input[name="m"]','1500');assert.equal(await pg.locator('#overlay input[name="s"]').count(),0);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);await h.waitFlush();
 assert.equal(await rd('ofoM(thisMonth())'),1500);
 const B1=await J('budNu(thisMonth())');assert.equal(Math.round(B0.kvar-B1.kvar),1500,'potten minskar');assert.equal(Math.round(B1.fasta+B1.mh+B1.ofo+B1.spar+B1.lekT+B1.kvar),59000);
 const F=await J('budForslag(thisMonth())');assert.equal(F.ofo,Math.floor(F.fri*.15/100)*100,'Övrigt är en andel av det som fördelas (Henrik 23/12)');
 // köp registreras inte i appen (Henrik 23/12 em): raden är bara beloppet
 assert.equal(await pg.locator('.ovl-r:has([data-act="ekoOfo"]) .eko-chev').count(),0);assert.ok(/1.500 kr/.test(await pg.locator('.ovl-i[data-act="ekoOfo"]').innerText()));await h.shot('of-1-post');
 // Auto använder beloppet ni angett
 assert.equal((await J('budAuto(thisMonth())')).v.ofo,1500);
 console.log('PASS eko-ofo')};
