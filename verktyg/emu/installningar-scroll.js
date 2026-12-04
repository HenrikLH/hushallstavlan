// Inställningar: scrollläget ska stå kvar när man slår på/av en brytare eller väljer i ett reglage längre ner i en del.
// DEL=utseende (standard) väljer del, DELAR=1 går igenom alla delar. SCENARIO FAIL om sidan hoppar mer än 4 px.
module.exports=async(pg,h)=>{
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);
 const delar=process.env.DELAR?await pg.locator('.pref-section').evaluateAll(a=>a.map(x=>x.dataset.k.slice(5))):[process.env.DEL||'utseende'];
 const Q='#overlay .pref-section[open] input[type=checkbox]:not([disabled]), #overlay .pref-section[open] .segc button';
 const bad=[];let n=0;
 for(const del of delar){
  if(!await pg.locator('#overlay [data-k="pref-'+del+'"][open]').count()){await pg.locator('[data-k="pref-'+del+'"]>summary').click();await h.idle(500)}
  const antal=await pg.locator(Q).count();if(process.env.DBG)console.log('del',del,antal);
  for(let i=0;i<antal;i++){
   const info=await pg.evaluate(([Q,i])=>{const b=document.querySelector('#overlay .sheet-body'),x=document.querySelectorAll(Q)[i];if(!x)return null;const r=(x.closest('label')||x).getBoundingClientRect();if(r.height<=0)return null;
    if(x.closest('.segc')&&x.getAttribute('aria-pressed')==='true')return null;
    b.scrollTop=Math.max(0,r.top+b.scrollTop-b.getBoundingClientRect().top-b.clientHeight*.6);return{y:b.scrollTop,t:((x.closest('.cell,label,.segc')||x).textContent||'').trim().slice(0,40)+(x.tagName==='BUTTON'?' → '+x.textContent:'')}},[Q,i]);
   if(!info||info.y<40)continue;await h.idle(120);
   if(/Design|Utvecklarläge|Väggtavla|Visa rutnummer/.test(info.t))continue; // byter hela appen
   await pg.evaluate(([Q,i])=>{const x=document.querySelectorAll(Q)[i];(x.closest('label')||x).click()},[Q,i]);await h.idle(500);
   const y1=await pg.evaluate(()=>{const b=document.querySelector('#overlay .sheet-body');return b?b.scrollTop:-1});n++;
   const ok=Math.abs(y1-info.y)<=4;console.log((ok?'ok   ':'HOPP ')+del+' '+Math.round(info.y)+' → '+Math.round(y1)+'  '+info.t);if(!ok)bad.push(del+': '+info.t);
   if(!await pg.locator('#overlay [data-k="pref-'+del+'"][open]').count()){if(!await pg.locator('form[data-form="settings"]').count()){await pg.locator('[data-act="settings"]').first().click();await h.idle(500)}await pg.locator('[data-k="pref-'+del+'"]>summary').click();await h.idle(400)}
  }
  if(await pg.locator('.pref-bk').isVisible())await pg.locator('.pref-bk').click();await h.idle(700);
 }
 if(bad.length)throw new Error('Sidan hoppar vid: '+bad.join(' | '));
 console.log('PASS installningar-scroll, '+n+' val provade');
};
