const assert=require('node:assert/strict');
// Överföringar (Henrik 21/12): samma utfällbara lista som sammanfattningen, prick = stående överföring saknas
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
 await rd(`(S.ekoX=Object.assign({},S.ekoX,{'ov|shared':true,'ov|${ps[0]}':true,'ov|lek:${ps[0]}':true}),render(),1)`);await h.idle(600);
 for(let i=0;i<3;i++){await pg.evaluate(y=>scrollTo(0,y),i*800);await h.idle(300);await h.shot('over-x'+i)}
 // Henrik 23/12: lekpengen är lika stor och minskas inte av spar; spar står bara i kortet Spar; allt summerar till inkomsten
 const B=await J('budNu(thisMonth())');assert.deepEqual(ps.map(p=>B.lekB[p]),[3000,3000]);
 // samma hierarki som sammanfattningen: post → person → innehåll, Gemensamt först; allt summerar
 const niv=k=>pg.evaluate(k=>[...(k?document.querySelector('[data-act="ekoX"][data-id="'+k+'"]').nextElementSibling:document.querySelector('[data-ref="E11"]')).querySelectorAll(':scope>.kh-r')].map(e=>[e.querySelector('.grow').firstChild.nodeType===3?e.querySelector('.grow').firstChild.data:e.querySelector('.grow').childNodes[1].data,e.querySelector('.val').innerText]),k);
 const tal=t=>Number(t.replace(/[^\d−]/g,'').replace('−','-')),sum=L=>L.reduce((a,y)=>a+tal(y[1]),0),K=await niv('');console.log('POSTER',JSON.stringify(K));
 assert.deepEqual(K.map(y=>y[0]),['Fasta utgifter','Mat och husgeråd','Spar','Lekpeng','Kvar i potten']);assert.equal(sum(K),59000);
 for(const [k,n,L] of [['ov|fasta','Fasta utgifter',['Gemensamt']],['ov|spar','Spar',['Gemensamt','Henrik','Cornelia']],['ov|lek','Lekpeng',['Henrik','Cornelia']]]){const x=await niv(k);assert.deepEqual(x.map(y=>y[0]),L);assert.equal(sum(x),tal(K.find(y=>y[0]===n)[1]),k)}
 // ett belopp gäller båda
 await rd(`(ACT.ekoMp('${ps[1]}'),1)`);await h.idle(500);await pg.fill('#overlay input[name="p1"]','3500');await h.shot('over-blad');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 assert.deepEqual(await J(`mpeng(thisMonth()).v`),{[ps[0]]:3500,[ps[1]]:3500});
 // pricken bekräftar
 await klick('.ov-pr[data-id="h"]');await h.waitFlush();assert.equal(await rd("ovState(ekoList('shared').find(x=>x.id==='h'),'shared')"),'ok');
 console.log('PASS eko-overforingar')};
