// Scroll reveal (Henrik 11/12): kort och listor glider in när de rullas fram, bara på telefonen.
// Kör: node verktyg/emu/run.js verktyg/emu/scroll-reveal.js
//      REDUCED=1 node verktyg/emu/run.js verktyg/emu/scroll-reveal.js        (reducerad rörelse: inget döljs)
//      LS='{"motion":"0"}' node verktyg/emu/run.js verktyg/emu/scroll-reveal.js (Animationer av)
//      LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/scroll-reveal.js
// Kontrollerar: allt som syns i fönstret är helt framme (opacitet 1) överst och längst ner, kort under kanten är dolda när effekten är på.
module.exports=async(pg,h)=>{
 const fel=m=>{console.log('SCENARIO FAIL '+m);process.exitCode=1};
 const av=process.env.REDUCED==='1'||/"motion":"0"/.test(process.env.LS||'')||/"wall":"1"/.test(process.env.LS||'');
 const SEL='#main :is(.group,.wcard,.bcard,.wx-tile)';
 const mat=bot=>pg.evaluate(([sel,bot])=>{const vh=innerHeight,o=[];document.querySelectorAll(sel).forEach(e=>{const r=e.getBoundingClientRect();if(!r.height)return;const op=+getComputedStyle(e).opacity;o.push({syns:r.top<vh-1&&r.bottom>1&&r.top>-1&&r.bottom<(bot?vh+1:vh-150),under:r.top>vh+10,op,c:e.className,klipp:(()=>{for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement)if(/hidden|auto|scroll/.test(getComputedStyle(a).overflowY))return a.className;return''})()})});return{rv:document.documentElement.classList.contains('rv'),o}},[SEL,bot]);
 const koll=async(namn,vantaRv)=>{await h.idle(500);
  for(const lage of ['topp','botten']){if(lage==='botten'){await pg.evaluate(()=>scrollTo(0,document.scrollingElement.scrollHeight));await h.idle(400)}
   const m=await mat(lage==='botten');const k=m.o.filter(x=>x.klipp);if(k.length)fel(namn+': kort inuti rullande/klippt ruta ('+k[0].c+' i '+k[0].klipp+'), följer fel rullning');if(m.rv!==(vantaRv&&!/"(wall":"1|motion":"0)"/.test(process.env.LS||'')))fel(namn+': html.rv='+m.rv);
   const dolt=m.o.filter(x=>x.syns&&x.op<0.99);if(dolt.length)fel(namn+' '+lage+': '+dolt.length+' synliga kort inte helt framme ('+dolt.map(x=>x.c+' '+x.op.toFixed(2)).slice(0,3).join(', ')+')');
   if(lage==='topp'){const u=m.o.filter(x=>x.under);if(u.length){const d=u.filter(x=>x.op<0.5).length;if(av&&d)fel(namn+': '+d+' kort dolda fast effekten ska vara av');if(!av&&m.rv&&!d)fel(namn+': inget kort under kanten väntar på att glida in')}}
   console.log(namn+' '+lage+': '+m.o.length+' kort, rv='+m.rv)}
  await pg.evaluate(()=>scrollTo(0,0))};
 const nav=async v=>{await pg.click('[data-act="nav"][data-id="'+v+'"]');await h.idle(700)};
 await nav('mat');
 for(const t of ['vecka','recept','bank','efter','inkop']){await pg.click('[data-act="matTab"][data-id="'+t+'"]');await h.idle(700);await koll('mat-'+t,t!=='inkop')}
 await pg.click('[data-act="matTab"][data-id="recept"]');await h.idle(700);await pg.click('.bcard .bimg');await h.idle(900);await koll('receptsida',true);
 // Mitt i receptlistan: en bild när korten glider in
 await pg.evaluate(()=>window.__d("(S.recipe=null,render())"));await h.idle(700);await pg.evaluate(()=>scrollTo(0,2200));await h.idle(300);await pg.evaluate(()=>scrollTo(0,2420));await h.idle(200);await h.shot('rv-recept-mitt');
 await pg.evaluate(()=>scrollTo(0,0));
 await nav('oversikt');await koll('oversikt',false);
 await pg.click('[data-act="nav"][data-id="vader"]');await h.idle(900);await koll('vader',true);
 for(const v of ['kalender','uppgifter']){await nav(v);await koll(v,true)}
};
