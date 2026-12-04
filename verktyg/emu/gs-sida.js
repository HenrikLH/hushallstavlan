// Väggen: Uppgifter och Städ sida vid sida (förslag ht.gsSida a/b, Henrik 4/12). LS='{"wall":"1","me":"","gsSida":"a"}' VP=1368x912
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),y9=await read('addDays(today(),-9)'),tm=await read('addDays(today(),2)');
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Byta däck',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',t,'','','a3','egen',''],[false,'Boka frisör',tm,'','','a4','egen',''],[false,'Rensa förrådet','','','','a5','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);[['c1','Kök','Torka bänkar',2,10,y9],['c2','Badrum','Städa toalett',7,15,y9],['c3','Vardagsrum','Dammsuga',7,20,y9],['c4','Sovrum','Byta lakan',14,15,y9],['c5','Hall','Skaka mattor',14,10,y9]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 await pg.reload();await h.idle(1800);
 await pg.locator('#nav [data-act="nav"][data-id="uppgifter"]').first().click();await h.idle(1000);
 const v=await read('gsSida()');
 if(v){assert.equal(await pg.locator('.gs2 .gs-u').count(),1,'Uppgifter saknas');assert.equal(await pg.locator('.gs2 .gs-s').count(),1,'Städ saknas');
  const txt=await pg.locator('.gs2').innerText();for(const x of['Byta däck','Torka bänkar'])assert.ok(txt.includes(x),'saknas '+x);
  await pg.locator('.gs-u [data-act="taskToggle"][data-id="a1"]').first().click();await h.idle(900);assert.ok(await pg.locator('.gs2').count(),'bock ska stanna på sidan');}
 await h.shot('gs-'+(v||'nu'));
};
