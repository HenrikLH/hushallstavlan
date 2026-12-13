// Dammsugarrutan (S12) i Att göra > Städ har samma kant/bakgrund som korten under.
// LS='{"haDemo":"1"}' THEME=dark node verktyg/emu/run.js verktyg/emu/stad-robot-kant.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-id="uppgifter"]').click();await h.idle(900);
 await pg.evaluate(()=>window.__d('(S.taskTab="stad",render())'));await h.idle(900);
 const m=await pg.evaluate(()=>{const c=e=>{const n=document.querySelector(e);if(!n)return null;const s=getComputedStyle(n);return{bw:s.borderTopWidth,bg:s.backgroundColor,bi:s.backgroundImage.slice(0,20),sh:s.boxShadow.slice(0,40)}};return{rob:c('.stad-rob-g'),hero:c('.sx-hero')}});
 console.log(JSON.stringify(m));await h.shot('stad-robot-kant');
 assert.ok(m.rob.bw!=='0px'||m.rob.sh!=='none','dammsugarrutan har kant eller ram');
};
