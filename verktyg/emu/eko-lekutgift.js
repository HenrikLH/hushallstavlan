const assert=require('node:assert/strict');
// Ny privat utgift under Lekpeng (Henrik 21/12): Lägg till utgift i listan och i bladet, lekpengen förvald; från Fasta är potten förvald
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
 const p=ps[1],spara=async(n,b)=>{await pg.fill('#overlay input[name="name"]',n);await pg.fill('#overlay input[name="amount"]',b);await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(600);if(await rd('S.sheet')==='ov')await rd('(ACT.ovLater(),1)');await h.idle(400);await h.waitFlush()};
 const k0=(await J('budNu(thisMonth())')).lek[p];
 await klick('[data-act="ekoX"][data-id="ov|lf|'+p+'|'+p+'"]');await klick('[data-act="ekoX"][data-id="ov|lek|'+p+'"]');await h.shot('lu-1-lista');
 const lagg='.ovl-u[data-act="ekoCost"][data-list="'+p+'"]:not([data-id]):not([data-bet])';await klick(lagg);
 assert.equal(await pg.evaluate(p=>document.querySelector('#overlay input[name="bm_'+p+'"]:checked').value,p),'lek');await h.shot('lu-2-ny');await spara('Kläder','300');
 let c=(await J(`ekoList('${p}')`)).find(x=>x.name==='Kläder');assert.ok(c&&!c.gem);assert.equal(Math.round(k0-(await J('budNu(thisMonth())')).lek[p]),300);
 // samma sak från bladet
 await klick('.ovl-u[data-act="ekoMp"][data-id="'+p+'"]');await h.shot('lu-3-blad');await klick('#overlay [data-act="ekoCost"][data-list="'+p+'"]:not([data-id])');assert.equal(await rd('S.sheet'),'cost');await spara('Smink','100');
 assert.equal(Math.round(k0-(await J('budNu(thisMonth())')).lek[p]),400);
 // betalas den ur potten i stället minskar inte lekpengen
 const k1=(await J('budNu(thisMonth())')).lek[p];await klick(lagg);await pg.fill('#overlay input[name="name"]','Gym');await pg.evaluate(p=>document.querySelector('#overlay input[name="bm_'+p+'"][value="potten"]').click(),p);await spara('Gym','250');
 const c2=(await J(`ekoList('${p}')`)).find(x=>x.name==='Gym');assert.equal(c2.gem,1);assert.equal((await J('budNu(thisMonth())')).lek[p],k1);
 console.log('PASS eko-lekutgift')};
