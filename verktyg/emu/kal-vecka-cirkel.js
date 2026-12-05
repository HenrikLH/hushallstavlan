// Kalender → Vecka (telefon): dagcirkeln ska ligga mitt på tidslinjen och linjen får inte synas bakom den. Kör med NOW=2026-10-15T10:00:00+02:00 (mitt i veckan) och gärna LS={"ovny":"h","glas":"1"}
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const click=async s=>{await pg.locator(s).first().click();await h.idle(500)};
 if(await pg.locator('.nav-mini.on').isVisible())await click('.nav-mini.on');
 await click('#nav [data-act="nav"][data-id="kalender"]');
 await click('[data-act="calVy"][data-id="vecka"]');
 if(await pg.locator('.cv-tidig:not(.open)').count())await click('.cv-tidig');
 const M=await pg.evaluate(()=>[...document.querySelectorAll('.cv-tr')].map(r=>{const c=r.querySelector('.cv-tn').getBoundingClientRect(),l=getComputedStyle(r,':before'),rr=r.getBoundingClientRect(),lx=rr.left+parseFloat(l.left)+parseFloat(l.width)/2,s=r.querySelector('.cv-tn>span');const sr=s&&s.getBoundingClientRect();
  const ct=c.top-rr.top,lt=parseFloat(l.top);return{cls:r.className,linjeUnder:l.display==='none'||lt>=ct+c.height,cirkel:c.left+c.width/2,linje:lx,cy:c.top+c.height/2,iy:sr?sr.top+sr.height/2:null,bg:getComputedStyle(r.querySelector('.cv-tn')).backgroundColor,tx:[...r.querySelectorAll('.cv-tn small,.cv-tn b')].map(e=>{const b=e.getBoundingClientRect();return b.left+b.width/2})}}));
 console.log('MAT '+JSON.stringify(M));
 for(const m of M)assert.ok(m.linjeUnder,'linjen syns bakom cirkeln: '+JSON.stringify(m));
 for(const m of M)assert.ok(Math.abs(m.cirkel-m.linje)<0.6,'cirkeln ligger inte mitt på linjen: '+JSON.stringify(m));
 for(const m of M)for(const x of m.tx)assert.ok(Math.abs(x-m.cirkel)<1,'texten ligger inte mitt i cirkeln: '+JSON.stringify(m));
 await pg.evaluate(()=>{const e=document.querySelector('.cv-tl');e&&e.scrollIntoView({block:'start'});scrollBy(0,-80)});await h.idle(400);
 await h.shot('kal-vecka');
};
