// Notisplanen (Henrik 22/12): en notis = en sak, emoji som ikon, per person. Kör på väggen:
// NOW=2026-10-20T07:00 LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/notiser.js
module.exports=async(pg,h)=>{await pg.waitForTimeout(1500);
 const P=await pg.evaluate(()=>window.__d(`(()=>{const t=today();D().events.push({date:t,time:'08:30',title:'Tandläkare',who:'Henrik'},{date:t,time:'12:10',title:'Lunch med Erik',who:'Henrik'},{date:t,time:'17:30',title:'Padel',who:''},{date:t,time:'10:00',title:'Frisör',who:'Cornelia'},{date:addDays(t,2),time:'19:00',title:'Bokklubb',who:''});
  D().tasks.push({id:'n1',title:'Skriv till Katarina',due:t,who:'Henrik',done:false},{id:'n2',title:'Byt lakan',due:t,who:'',done:false},{id:'n3',title:'Ring banken',due:t,who:'Cornelia',done:false});
  EXT.yr.ts.forEach(x=>{const z=new Date(x.t);if(ymd(z)===t&&z.getHours()>=14&&z.getHours()<=18){x.pr=1.2;x.s='rain'}else if(x.pr!=null)x.pr=0});EXT.yr.at=Date.now();PUSHV=2;return pushPlan()})()`));
 console.log('PLAN '+JSON.stringify(P,null,1));
 const fel=[],has=(f,m)=>{if(!P.some(f))fel.push(m)};
 has(x=>x.typ==='dag'&&x.vem==='Henrik'&&/^Idag: Tandläkare 08:30/.test(x.titel),'morgonen för Henrik börjar med tandläkaren');
 has(x=>x.typ==='dag'&&x.vem==='Cornelia'&&/^Idag: Padel|^Idag: Frisör/.test(x.titel),'Cornelias morgon har inte Henriks tandläkare');
 if(P.some(x=>x.typ==='kal'&&x.vem==='Cornelia'&&/Tandläkare/.test(x.titel)))fel.push('Tandläkaren ska inte till Cornelia');
 has(x=>x.typ==='att'&&x.vem==='Henrik'&&/Skriv till Katarina/.test(x.text)&&!/Ring banken/.test(x.text),'kvar idag bara Henriks och gemensamma');
 has(x=>x.typ==='kal'&&x.url==='./#kalender','kalendern öppnar Kalender');
 const rg=P.find(x=>x.id.startsWith('regn-'));if(!rg||!/om 3 timmar/.test(rg.titel)||await pg.evaluate(t=>new Date(t*1000).getHours(),rg.t)!==11)fel.push('regn 3 h innan (kl. 11 för regn kl. 14)');
 has(x=>x.typ==='dag'&&x.vem==='Henrik'&&/regn från kl. 14/.test(x.text),'morgonen säger regnet');
 if(P.some(x=>x.typ==='mat'||/🍲|middag/i.test(x.titel+x.text)))fel.push('ingen mat i notiserna');
 if(P.some(x=>/middag(ar)? saknas|Ingen middag/i.test(x.titel+x.text)))fel.push('inget om middagar som saknas');
 if(P.some(x=>(x.text||'').split('\n').length>4))fel.push('högst fyra rader');
 if(fel.length)throw new Error(fel.join('; '));console.log('NOTISER OK')};
