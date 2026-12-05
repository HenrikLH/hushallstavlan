// Översiktens schema som vågrät vecka med pärlband (Henrik 29/11). Fyller veckan med händelser, tar bilder och provar trycken (KLICK=1).
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()');const dag=i=>pg.evaluate(([t,i])=>window.__d('addDays('+JSON.stringify(t)+','+i+')'),[t,i]);
 const g=h.gas.ctx,C=require('vm').runInContext('CALENDARS',g);require('vm').runInContext('today_=function(){return '+JSON.stringify(t)+'}',g);
 const at=(k,x)=>g.Utilities.parseDate(k+' '+x,'Europe/Stockholm','yyyy-MM-dd HH:mm');
 const c0=g.CalendarApp.getCalendarById(C[0].id),c1=g.CalendarApp.getCalendarById(C[1].id);
 const E=[[0,0,'Tandläkare','08:00','09:00'],[0,1,'Yoga','18:00','19:15'],[0,0,'Möte med banken','13:00','14:00'],[1,1,'Lunch med Sara','12:00','13:00'],[1,0,'Gymmet','17:00','18:00'],[2,0,'Klippning','10:00','10:45'],[2,1,'Middag hos Anna','18:30','21:00'],[3,1,'Simhallen','09:00','10:30'],[4,0,'Padel','19:00','20:30'],[5,1,'Bokcirkel','15:00','17:00']];
 for(const [i,c,n,a,b] of E){const k=await dag(i);(c?c1:c0).createEvent(n,at(k,a),at(k,b),c?{description:'Vem: Cornelia'}:{})}
 g.kalenderSynk_();
 await pg.reload();await h.idle(1800);
 if(await pg.locator('.nav-mini.on').isVisible().catch(()=>0))await pg.locator('.nav-mini.on').click();
 await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click().catch(()=>{});await h.idle(1200);
 const N=process.env.NAMN||'tl';
 // linjen går inte genom cirklarna, och Idags gröna linje visar hur mycket av dygnet som gått (Henrik 4/12)
 const f=await pg.evaluate(()=>{const e=document.querySelector('.ov-dagf');if(!e)return null;const n=new Date(),m=n.getHours()*60+n.getMinutes(),b=e.getBoundingClientRect(),c=[...document.querySelectorAll('.ov-db')].map(x=>x.getBoundingClientRect());
  const lin=[...document.querySelectorAll('.ov-dh')].flatMap(d=>['::before','::after'].map(p=>{const s=getComputedStyle(d,p),r=d.getBoundingClientRect();return[r.left+parseFloat(s.left),r.right-parseFloat(s.right)]}));
  return{v:+e.style.getPropertyValue('--dag'),bor:Math.floor(m/15)/96,genom:lin.filter(([a,z])=>c.some(k=>a<k.right-1&&z>k.left+1)).length,w:b.width}});
 console.log('dagens linje',JSON.stringify(f));if(f===null&&await pg.$('.ot-sch.ov-b .ov-dh.idag')||f&&(Math.abs(f.v-f.bor)>.002||f.genom))throw new Error('dagcirklarna: '+JSON.stringify(f));
 await h.shot(N+'-1');
 if(!await read('wallBoardOn()')){const y=await pg.evaluate(()=>{const e=document.querySelector('.ot-sch');return e?e.getBoundingClientRect().top+scrollY-70:0});await pg.evaluate(y=>scrollTo(0,y),y);await h.idle(500);await h.shot(N+'-2')}
 if(process.env.KLICK&&await pg.$('.ov-k')){
  await pg.locator('.ov-dh:nth-child(2) .ov-db').click();await h.idle(600);
  const v=await read('S.view+"/"+S.calVy+"/"+S.calDay');if(!/^kalender\/dag\//.test(v))throw new Error('dagbrickan: '+v);console.log('dagbricka →',v);
  await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
  await pg.locator('.ov-ev[data-act="evEdit"]').first().click();await h.idle(800);
  const sh=await read('S.sheet&&S.sheet.type||S.sheet');console.log('händelse →',JSON.stringify(sh));if(!sh)throw new Error('inget blad');
 }
};
