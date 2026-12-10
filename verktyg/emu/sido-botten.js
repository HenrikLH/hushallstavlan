// Väggens sidomeny: panelknappen och profilknappen ligger alltid längst ner (Henrik 6/12), även när ön är tom.
// Kör: LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/sido-botten.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 if(!await r('sidoOn()')){console.log('ingen sidomeny, hoppar');return}
 await pg.locator('.nav.sido [data-id="oversikt"]').click();await h.idle(1200);
 const m=()=>r(`(()=>{const n=document.querySelector('.nav.sido').getBoundingClientRect(),t=document.querySelector('.nav.sido .nav-tog').getBoundingClientRect(),me=document.querySelector('.nav.sido .nav-me'),e=me?me.getBoundingClientRect():t,l=document.querySelector('.nav.sido .sido-liv');return{nb:Math.round(n.bottom),tt:Math.round(t.top),eb:Math.round(e.bottom),liv:l?getComputedStyle(l).display+' '+l.className:'-'}})()`);
 for(const ut of [0,1]){if(ut)await pg.locator('.nav.sido .nav-tog').click(),await h.idle(700);
  const x=await m();console.log('ut='+ut,JSON.stringify(x));await h.shot('sido-'+(ut?'ut':'in'));
  assert(x.nb-x.eb<=28,'profil/panelknapp längst ner ('+(x.nb-x.eb)+' px kvar)')}
 console.log('sido-botten ok')};
