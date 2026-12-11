// Dammsugarens knapprad och telefonens ö ska inte krocka (Henrik 11/12). Kör: LS='{"ovny":"h","navx":"o","haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/o-robot.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await h.idle(1500);await r(`((()=>{const x=haData().apparater.find(a=>a.typ==="robot");x.st="charging";x.pct=null})(),S.view='robot',render(),1)`);await h.idle(1500);
 for(const [n,y] of [['topp',0],['mitt',420]]){await r(`(scrollTo(0,${y}),1)`);await h.idle(700);
  const m=await r(`(()=>{const kn=[...document.querySelectorAll('.rob-vy .ha-bar>button')].map(b=>b.getBoundingClientRect()),o=document.querySelector('#navx .nx-o').getBoundingClientRect();return{knBot:Math.round(Math.max(...kn.map(b=>b.bottom))),oTop:Math.round(o.top)}})()`);
  console.log('robot',n,JSON.stringify(m));await h.shot('o-robot-'+n);assert.ok(m.knBot<=m.oTop-12,'knapparna slutar minst 12 px ovanför ön ('+n+')')}};
