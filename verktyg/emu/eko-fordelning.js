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
 const kort=()=>pg.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.fd-l>div')].map(e=>[e.dataset.k,[parseInt(e.querySelector('b').textContent),Number(e.querySelector('em').textContent.replace(/[^\d−]/g,'').replace('−','-'))]])));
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
 console.log('PASS eko-fordelning')};
