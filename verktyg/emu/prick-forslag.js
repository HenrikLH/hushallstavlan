// Förslag 10/12: vad betyder pricken? ALT=0 (som nu), a, b, c. Pricken på H = utkorgen osänd >10 s (utkTick), prickar på notisbrickorna = sen.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),y=await read('addDays(today(),-2)'),y9=await read('addDays(today(),-9)');
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Lägg in tidigare betalning',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',y,'','','a3','egen',''],[false,'Betala hyran',t,'','','a4','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);[['c1','Kök','Torka bänkar',2,10,y9],['c2','Badrum','Städa toalett',7,15,y9],['c3','Hall','Skaka mattor',14,10,y],['c4','Kök','Diska',1,10,y],['c5','Vardagsrum','Dammsuga',7,20,y]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 const M=h.sheet('Matsedel');M.splice(1);
 await pg.reload();await h.idle(1800);await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
 await pg.locator('.nt-r button').first().waitFor();
 console.log('brickor',await pg.locator('.nt-r button').evaluateAll(b=>b.map(x=>x.className+':'+x.innerText)));
 await pg.evaluate(()=>document.documentElement.classList.add('utk'));
 const ALT=process.env.ALT||'0';
 if(ALT!=='0')await pg.evaluate(require('./prick-alt.js'),ALT);
 await h.idle(300);await h.shot('prick-'+ALT);
 if(process.env.OPEN){await pg.evaluate(require('./prick-alt.js'),ALT+'o');await h.idle(500);await h.shot('prick-'+ALT+'-oppen')}
};
