// Soluppgång/solnedgång som egen kolumn i timprognosen (Översikt-väderkortet och vädersidan), som i iPhones Väder.
// NOW=2026-10-18T15:30+02:00 ger solnedgång ca 17.5x (låtsasvädret gäller från 18/10) inom de närmaste timmarna.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('[data-act="nav"][data-id="oversikt"]').first().click();await h.idle(1200);
 const sel='.ot-tim .sol, .vt-tim .sol, .bwx-h .sol';
 const n=await pg.locator(sel).count();console.log('solkolumner på Översikt:',n);
 if(n){const t=await pg.locator(sel).first().textContent();console.log('text:',t);assert.match(t,/\d\d\.\d\dSol [↑↓]/);
  await pg.locator(sel).first().scrollIntoViewIfNeeded();}
 await h.shot('sol-oversikt');
 await pg.locator('[data-act="nav"][data-id="vader"]').first().click();await h.idle(1500);
 const k=await pg.locator('.wxC-svg text').allTextContents();console.log('solkolumner i kurvan:',k.filter(t=>/^Sol /.test(t)).length);
 await h.shot('sol-vader');
};
