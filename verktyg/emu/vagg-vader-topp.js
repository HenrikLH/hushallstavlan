// Väggens Översikt: väderrutan i toppen och platsen till vänster (Henrik 11/12).
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/vagg-vader-topp.js
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1500);
 const m=await pg.evaluate(()=>{const g=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [s,Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]};return ['.ot-head','.ot-wx','.vt-wx','.ot-sch','.ot-hus','.ot-gora','.ot-fod'].map(g).filter(Boolean)});
 console.log(JSON.stringify(m));
 await h.shot('vvt-'+(process.env.VVT||'nu'));
};
