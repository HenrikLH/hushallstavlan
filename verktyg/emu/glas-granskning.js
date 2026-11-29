// Glas: letar efter täckande ytor (ogenomskinlig bakgrund) som saknar glaset, i varje vy som alla-flikar.js öppnar.
// Kör: LS='{"ovny":"h","glas":"1"}' node verktyg/emu/run.js verktyg/emu/glas-granskning.js
const alla=require('./alla-flikar.js');
module.exports=async(pg,h)=>{const fynd=new Map();const shot=h.shot.bind(h);
 h.shot=async(n,f)=>{const l=await pg.evaluate(()=>{const out=[];const a=c=>{const m=c.match(/rgba?\(([^)]+)\)|color\(srgb ([^)]+)\)/);if(!m)return 0;const p=(m[1]||m[2]).split(/[ ,\/]+/).filter(Boolean);return p.length>3?+p[3]:1};
  for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')continue;const r=e.getBoundingClientRect();if(r.width<70||r.height<28||r.bottom<0||r.top>innerHeight)continue;
   const bg=s.backgroundColor,bi=s.backgroundImage;if(e.closest('svg'))continue;const nm=e.tagName.toLowerCase()+'.'+[...e.classList].slice(0,3).join('.');
   if(a(bg)>=.8){out.push('TÄCKER  '+nm+' '+bg);continue}
   // yta direkt på sidans bakgrund (ingen förälder med egen yta) utan glas: varken oskärpa eller glaskant
   if(a(bg)<.04&&bi==='none')continue;if(s.backdropFilter!=='none'||/inset/.test(s.boxShadow))continue;
   let p=e.parentElement,pa=false;while(p&&p!==document.body){const q=getComputedStyle(p);if(a(q.backgroundColor)>=.04||q.backgroundImage!=='none'||q.backdropFilter!=='none'){pa=true;break}p=p.parentElement}
   if(!pa)out.push('UTAN GLAS '+nm+' '+bg)}return out});
  for(const x of l){if(!fynd.has(x))fynd.set(x,n)}return shot(n,f)};
 await alla(pg,h);
 console.log('== täckande ytor ('+fynd.size+')');for(const[k,v]of fynd)console.log(v.padEnd(22),k)};
