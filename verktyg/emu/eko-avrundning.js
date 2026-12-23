const assert=require('node:assert/strict');
// Avrundning i Gemensam (Henrik 23/12): fasta utgifter får buffert och avrundas uppåt per konto, mellanskillnaden tas ur potten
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
 await rd(`(updJSON('ekonomi',{},o=>{o.personal['${ps[0]}'].find(x=>x.id==='m0').gem=1;delete o.buffer;delete o.round;return o}),1)`);await h.waitFlush();await h.idle(400);
 const sum=B=>Math.round(B.fasta+B.mh+B.ofo+B.spar+B.lekT+B.kvar);
 // gemensamt 14 900; presenterna läggs till exakt → 2 % → uppåt till 100; Henriks mobil 299 → 304,98 → 400
 let B=await J('budNu(thisMonth())');const gem=14900,pres=B.c.pres,upp=(x,b,r)=>Math.ceil(x*(1+b/100)/r-1e-9)*r;
 assert.equal(Math.round(gem+B.P.avr.shared),upp(gem,2,100));assert.equal(Math.round(299+B.P.avr[ps[0]]),400);assert.equal(Math.round(B.P.avr[ps[1]]),0);assert.equal(sum(B),59000,'summan går inte ihop');assert.ok(pres>0&&pres%100,'testet behöver ett ojämnt presentbelopp');
 const F=await J('budForslag(thisMonth())');assert.equal(Math.round(F.kost),upp(gem,2,100)+400+Math.round(pres));
 const tal=t=>Number(t.replace(/[^\d−]/g,'').replace('−','-'));
 // raderna under varje post ska summera till posten, i sammanfattningen och i Överföringar
 const koll=async k=>{const x=await pg.evaluate(k=>{const b=document.querySelector('[data-act="ekoX"][data-id="'+k+'"]'),v=e=>e.querySelector('.val')?.innerText||'0';return{p:v(b),n:b.innerText.replace(/\s+/g,' '),r:[...b.nextElementSibling.children].filter(e=>e.classList.contains('kh-r')).map(e=>[e.innerText.replace(/\s+/g,' '),v(e)])}},k);
  console.log('RADER',JSON.stringify(x));assert.equal(x.r.reduce((a,y)=>a+tal(y[1]),0),tal(x.p),k+' summerar inte');return x};
 await rd(`(S.ekoX={fasta:true,'fasta|shared':true,'fasta|${ps[0]}':true},render(),1)`);await h.idle(500);
 assert.equal(tal((await koll('fasta')).p),upp(gem,2,100)+400+Math.round(pres));assert.ok((await koll('fasta|shared')).r.some(y=>/^Avrundning/.test(y[0])));await koll('fasta|'+ps[0]);
 await pg.evaluate(()=>document.querySelector('[data-id="fasta"]').scrollIntoView({block:'start'}));await pg.evaluate(()=>scrollBy(0,-90));await h.idle(300);await h.shot('av-1-sammanfattning');
 await rd(`(ACT.ekoSida('over'),1)`);await h.idle(800);
 const K=await J("ovKonton(pottCalc(thisMonth()),thisMonth()).map(x=>[x.k,x.v])");assert.equal(K.find(x=>x[0]==='fasta|shared')[1],upp(gem,2,100));assert.ok(Math.abs(K.reduce((a,x)=>a+x[1],0)-(59000-(await J('budNu(thisMonth())')).kvar))<=K.length/2,'Överföringar går inte ihop');await h.shot('av-2-overforingar');
 // tryck på Avrundning i kontots blad: ändra regeln
 await klick('.ovf-l [data-id="fasta|shared"]');await klick('#overlay [data-act="ekoAvr"]');assert.equal(await rd('S.sheet'),'avr');await h.shot('av-3-blad');
 await pg.fill('#overlay input[name="b"]','2,5');await pg.fill('#overlay input[name="r"]','50');await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);await h.waitFlush();
 B=await J('budNu(thisMonth())');assert.equal(Math.round(gem+B.P.avr.shared),upp(gem,2.5,50));assert.equal(sum(B),59000);
 // utan buffert och avrundning blir det exakt, och raden finns kvar så att regeln går att slå på igen
 await rd(`(updJSON('ekonomi',{},o=>{o.buffer=0;o.round=1;return o}),1)`);await h.idle(500);B=await J('budNu(thisMonth())');assert.ok(B.P.avr.sum<2);await klick('.ovf-l [data-id="fasta|shared"]');assert.ok(await pg.locator('#overlay [data-act="ekoAvr"]').count());
 console.log('PASS eko-avrundning')};
