const assert=require('node:assert/strict');
// Presenter (Henrik 23/12): raden i Ekonomi och bladet visar samma belopp: snittet över valt antal år från i år,
// oavsett vilken månad man tittar på, och direkt efter att antal år eller belopp ändrats i bladet
module.exports=async(pg,h)=>{const rd=s=>pg.evaluate(s=>window.__d(s),s);
 const klick=async s=>{await pg.evaluate(s=>{window.__d('A.user=A.touch=Date.now()');const e=document.querySelector(s);if(!e)throw new Error('saknas '+s);e.click()},s);await h.idle(600)};
 // många fyller jämnt i år men inte nästa år, så åren skiljer sig
 await rd(`(()=>{const ps=people(),m=thisMonth(),y=+m.slice(0,4);updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});updJSON('ekonomi',{},o=>{o.pott=1;o.mpM={[m]:{[ps[0]]:3000,[ps[1]]:3000}};return o});
  updJSON('onskelista',[],L=>(L||[]).filter(x=>!x.fod).concat([{fod:1,del:[],pb:{ar:1,fem:0},add:[1,2,3,4,5].map(i=>({namn:'Vuxen'+i,datum:'05-1'+i,ar:y-30})).concat([1,2,3].map(i=>({namn:'Barn'+i,datum:'0'+i+'-12',ar:y-6})))}]));return 1})()`);await h.waitFlush();
 await klick('[data-act="nav"][data-id="hemmet"]');await klick('.hem-kort button[data-id="ekonomi"]');await klick('[data-act="ekoX"][data-id="fasta"]');
 const rad=()=>pg.evaluate(()=>document.querySelector('.korthet [data-act="presBud"] .val').innerText),blad=()=>pg.evaluate(()=>document.querySelector('#overlay .pb-big').innerText);
 const lika=async t=>{const r=await rad();await klick('.korthet [data-act="presBud"]');const b=await blad();console.log('BELOPP',t,r,b);assert.equal(b,r,t);return b};
 const a=await lika('denna månad');await klick('#overlay [data-act="sheetClose"]');
 for(let i=0;i<4;i++)await klick('[data-act="ekoMonth"][data-d="1"]');
 const b=await lika('nästa år');assert.equal(a,b,'beloppet ska vara samma alla månader');await h.shot('ep-blad');
 // ändra i bladet: raden följer med
 await klick('#overlay [data-act="presStep"][data-id="barn"][data-d="50"]');const n=await blad();assert.notEqual(n,b);await klick('#overlay [data-act="sheetClose"]');assert.equal(await rad(),n,'raden följer inte ändringen i bladet');
 // fler år ger snittet: 3 år = (5×500 + 3×3×300) / 36
 await klick('.korthet [data-act="presBud"]');for(let i=0;i<2;i++)await klick('#overlay [data-act="presStep"][data-id="ar"][data-d="1"]');assert.equal((await blad()).replace(/\D/g,''),String(Math.ceil((2500+2700)/36)));await h.shot('ep-3ar');await klick('#overlay [data-act="sheetClose"]');assert.equal((await rad()).replace(/\D/g,''),'145');
 console.log('PASS eko-presenter')};
