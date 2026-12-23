const assert=require('node:assert/strict');
// Överföringar i Gemensam (Henrik 23/12 kväll): flödet är en ren sammanfattning med en rad per bankkonto, kortbunten gör en överföring i taget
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
 await rd("(ACT.ekoSida('over'),1)");await h.idle(800);await h.shot('over-0');
 const m=await rd('thisMonth()'),konton=async()=>(await J(`ovKonton(pottCalc('${m}'),'${m}')`)).map(x=>[x.k,x.v,x.d]),ant=()=>rd(`ovGora('${m}').length`),upp=x=>Math.ceil(x*1.02/100-1e-9)*100;
 // allt som lämnar potten finns på exakt ett konto, och bara det som är knappen i kortet är en åtgärd
 const K=await konton(),B=await J('budNu(thisMonth())');console.log('KONTON',JSON.stringify(K));
 assert.equal(K.reduce((a,x)=>a+x[1],0),59000-B.kvar,'flödet går inte ihop med budgeten');
 const v=Object.fromEntries(K);assert.equal(v['fasta|shared'],upp(14900));assert.equal(v['fasta|'+ps[0]],1749);assert.equal(v['lek|'+ps[0]],3000-1749);assert.equal(v['lek|'+ps[1]],1900);assert.equal(v['spar|a1'],1500);
 assert.equal(await pg.locator('.ovf-l button').count(),K.length);assert.equal(await pg.locator('.ovf .ov-pr,.ovf [data-act="ovDone"],.ovf input').count(),0,'sammanfattningen har bockar');
 // namnen får plats och överlappar inte beloppen
 assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('.ovf-l button')].filter(e=>{const b=e.querySelector('b'),t=e.querySelector('small'),v=e.querySelector('.val').getBoundingClientRect();return b.scrollWidth>b.clientWidth||t.getBoundingClientRect().left+t.scrollWidth>v.left}).map(e=>e.innerText)),[],'text klipps');
 // kontobladet: innehållet
 await klick('.ovf-l [data-id="fasta|shared"]');assert.ok(/Hyra/.test(await pg.locator('#overlay').innerText())&&/Avrundning/.test(await pg.locator('#overlay').innerText()));await h.shot('over-konto');await klick('#overlay .tb.strong');
 // kortbunten. Den andras egna utgifter visas inte (dem når bara ägaren)
 const n0=await ant();const kvar=async()=>Number(((await pg.locator('.ovf-go').getAttribute('aria-label')).match(/\d+/)||[])[0]);assert.equal(await kvar(),n0);assert.equal((await pg.locator('.ovf-go').innerText()).trim(),'');assert.equal(await pg.locator('.ovf-r .k').count(),0,'ringen ska vara tom');
 const me=await rd('S.me');assert.equal(n0,K.length+2+(ps.includes(me)?(me===ps[0]?2:1):3));
 await klick('.ovf-go');await h.shot('over-bunt');assert.equal(await pg.locator('.kbu-ko').count(),4);assert.equal(await pg.locator('.kbu-t .num').innerText(),'1 av '+n0);
 await klick('.kbu-d');await h.waitFlush();assert.equal(await ant(),n0-1);assert.equal(await rd(`ovKv('${K[0][0]}').a`),K[0][1]);assert.equal(await pg.locator('.kbu-ko').count(),4,'kortet ligger kvar');assert.equal(await pg.locator('.kbu-t .num').innerText(),'2 av '+n0);
 await klick('.kbu-an');await h.waitFlush();assert.equal(await ant(),n0,'Ångra återställer inte');await klick('.kbu-d');await klick('.kbu-h');assert.equal(await ant(),n0-1);assert.equal(await pg.locator('.kbu-t .num').innerText(),'3 av '+n0);
 // resten; en utgift dras från kontot för fasta utgifter till Betalkontot
 let sett=0;for(let i=0;i<40&&await pg.locator('.kbu-d').count();i++){if(!sett&&/Betalkontot/.test(await pg.locator('.kbu-ko.k0').innerText())){sett=1;await h.shot('over-utgift')}await klick('.kbu-d')}
 await h.waitFlush();assert.ok(sett,'utgifternas överföringar saknas');assert.equal(await ant(),1);assert.ok(/1 kvar/.test(await pg.locator('.kbu-slut').innerText()));await h.shot('over-slut');
 await klick('.kbu .btn-fill');assert.equal(await pg.locator('.kbu').count(),0);assert.equal(await rd("ovState(ekoList('shared').find(x=>x.id==='h'),'shared')"),'ok');
 await klick('.ovf-go');await klick('.kbu-d');await klick('.kbu .btn-fill');await h.waitFlush();assert.equal(await pg.locator('.ovf-go').count(),0,'knappen ska försvinna');
 // ändras ett belopp kommer överföringen tillbaka med det gamla beloppet
 await rd(`(updJSON('ekonomi',{},o=>{o.spar=o.spar.map(x=>x.id==='a1'?Object.assign({},x,{amount:2000}):x);return o}),render(),1)`);await h.waitFlush();await h.idle(400);
 assert.equal(await kvar(),1);{const r=parseFloat(await pg.locator('.ovf-r .k').getAttribute('stroke-dasharray'));assert.ok(r>90&&r<100,'ringen '+r)}await pg.evaluate(()=>scrollTo(0,0));await h.shot('over-ring');await klick('.ovf-go');assert.ok(/Ändra från 1.500 kr/.test(await pg.locator('.kbu-s').innerText()));await h.shot('over-andrad');await klick('.kbu-x');
 // Fördela ligger i egen flik
 await pg.evaluate(()=>document.querySelector('[data-act="ovVy"][data-id="fordela"]').click());await h.idle(600);assert.equal(await pg.locator('.fd').count(),1);assert.equal(await pg.locator('.ovf').count(),0);
 console.log('PASS eko-overforingar')};
