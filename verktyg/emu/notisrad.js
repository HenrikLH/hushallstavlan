// Notisraden under klockan på telefonen (Henrik 5/12 valde A, ls ht.notis=a + ht.dev=1): bara det som behöver dig, tryck fäller ut sakerna med Klar.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),y=await read('addDays(today(),-2)'),y9=await read('addDays(today(),-9)');
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Byta däck',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',y,'','','a3','egen',''],[false,'Betala hyran',t,'','','a4','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);[['c1','Kök','Torka bänkar',2,10,y9],['c2','Badrum','Städa toalett',7,15,y9],['c3','Hall','Skaka mattor',14,10,y9]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 const M=h.sheet('Matsedel');M.splice(1);
 await pg.reload();await h.idle(1800);await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
 const v=await read('NTX()');assert.ok(v,'ht.notis ska vara satt');
 assert.equal(await pg.locator('.ot-t .ot-nu').count(),0,'Just nu ersätts av notisraden');
 const sel=v==='a'?'.nt-r button':'.nt-sum';await pg.locator(sel).first().waitFor();
 console.log('brickor',await pg.locator(v==='a'?'.nt-r button b':'.nt-st').allInnerTexts());
 await h.shot('notis-'+v+'-stangd');
 await pg.locator(sel).first().click();await h.idle(500);
 assert.ok(await pg.locator('.nt-p .ot-nt').count()>0,'utfällt ska visa saker');
 if(v==='a')console.log('val',await pg.locator('.nt-r button.val').first().evaluate(e=>getComputedStyle(e).color+' '+getComputedStyle(e).backgroundColor+' '+document.documentElement.dataset.theme));await h.shot('notis-'+v+'-oppen');
 const n0=await pg.locator('.nt-p .ot-ntk').count();await pg.locator('.nt-p .ot-ntk').first().click();await h.idle(600);
 console.log('Klar-knappar före/efter',n0,await pg.locator('.nt-p .ot-ntk').count());
 await pg.locator(v==='a'?'.nt-r button.val':sel).first().click();await h.idle(400);assert.equal(await pg.locator('.nt-p').count(),0,'tryck igen fäller ihop');
};
