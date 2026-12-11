// Väggens Enheter-ruta: Scener längst ner, Födelsedagar kvar under (Henrik 11/12).
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 NOW=2026-12-11T18:00 node verktyg/emu/run.js verktyg/emu/vagg-enheter-fod.js
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await r(`(settings().fodelsedagar=JSON.stringify([{namn:'Filippa Friberg',datum:'01-08',ar:2003},{namn:'Enya',datum:'01-17',ar:2017},{namn:'Emil',datum:'02-14',ar:1988}]),S.view='oversikt',render(),1)`);await h.idle(1500);
 const m=await pg.evaluate(()=>[...document.querySelectorAll('.ot-hus .ot-scl,.ot-fk,.ot-hus .ot-rums,.ot-hus')].map(e=>[e.className,Math.round(e.getBoundingClientRect().top),Math.round(e.getBoundingClientRect().bottom)]));
 console.log(JSON.stringify(m));await h.shot('enheter-fod');
};
