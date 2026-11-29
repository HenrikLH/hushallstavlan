// Ön med bubbla bredvid (t.ex. musik + dammsugare): öppna/stäng ska växa åt sidan och uppåt i ett svep, utan ryck när bubblan försvinner/kommer.
// Kör: LS='{"haDemo":"1","ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/navx-o-bubbla.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await r(`(S.view='oversikt',render(),1)`);await h.idle(1200);
 await r(`(S.timers.push({k:'t1',label:'Pastan',end:Date.now()+7*60000,dur:10*60000,ring:false,rid:''}),(()=>{const x=haData().apparater.find(a=>a.typ==="robot");x.st="cleaning";x.pct=42})(),render(),1)`);await h.idle(1400);
 assert.equal(await r(`!!document.querySelector('#navx .nx-bub')`),true,'bubbla finns');
 // spela in öns kanter varje bildruta
 const spela=async(act)=>{await r(`(window.__k=[],(function f(){const o=document.querySelector('#navx .nx-o').getBoundingClientRect();window.__k.push([o.left,o.right,o.top]);if(window.__k.length<70)requestAnimationFrame(f)})(),ACT[${JSON.stringify(act)}](),1)`);await pg.waitForTimeout(1500);return r('window.__k')};
 const kolla=(k,namn)=>{let mx=0,ix=0;for(let i=1;i<k.length;i++)for(const j of [0,1]){const d=Math.abs(k[i][j]-k[i-1][j]);if(i>k.length*.35&&d>mx){mx=d;ix=i}}
  console.log(namn,'kanter',k.filter((_,i)=>i%6===0).map(x=>x.map(Math.round).join('/')).join(' '),'största sena hopp',mx.toFixed(1),'vid',ix);assert.ok(mx<12,namn+': ryck i sidled sent i animationen ('+mx.toFixed(1)+' px)')};
 kolla(await spela('navxO'),'öppna');await h.shot('navx-bub-1-oppen');
 assert.equal(await r(`document.querySelectorAll('#navx .nx-bub').length`),0,'bubblan borta när öppen');
 kolla(await spela('navxO'),'stäng');
 assert.equal(await r(`!!document.querySelector('#navx .nx-bub:not(.nx-ab)')`),true,'bubblan tillbaka i flödet');
 const o=await r(`(()=>{const a=document.querySelector('#navx .nx-o').getBoundingClientRect(),b=document.querySelector('#navx .nx-bub').getBoundingClientRect();return [Math.round(b.left-a.right),Math.round(a.bottom-b.bottom)]})()`);assert.deepEqual(o,[8,0],'bubblan bredvid ön');
 await h.shot('navx-bub-2-stangd')};
