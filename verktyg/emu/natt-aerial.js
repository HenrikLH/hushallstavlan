// Nattläget (skärmsläckaren) ska sakna bakgrund även med Aerial/Glas: svart helt igenom, inget som bränns in (Henrik 22/12).
// Kör: LS='{"wall":"1","me":"","ovny":"h","aerial":"1"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/natt-aerial.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await pg.locator('#nav [data-id="oversikt"]').first().click();await h.idle(1500);
 assert(await r(`getComputedStyle(document.body,'::before').backgroundImage.includes('url(')`),'dagtid: landskapet finns');
 await pg.evaluate(()=>document.body.classList.add('is-night'));await h.idle(300);
 assert(await r(`getComputedStyle(document.body,'::before').display==='none'`),'natt: landskapet borta');
 assert(await r(`getComputedStyle(document.body).backgroundColor==='rgb(0, 0, 0)'`),'natt: svart bakgrund');
 await h.shot('natt-aerial');console.log('natt-aerial ok')}
