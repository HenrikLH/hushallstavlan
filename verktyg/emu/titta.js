// Att titta på (Henrik 10/12, B med C): klocka på sena notisbrickor, moln på profilknappen när ändringar inte nått arket; båda öppnar bladet.
// Kör: LS='{"notis":"a","dev":"1"}' NOW=2026-12-10T14:16 node verktyg/emu/run.js verktyg/emu/titta.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),y=await read('addDays(today(),-2)'),y9=await read('addDays(today(),-9)');
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Lägg in tidigare betalning',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',y,'','','a3','egen',''],[false,'Betala hyran',t,'','','a4','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);[['c1','Kök','Torka bänkar',2,10,y9],['c2','Badrum','Städa toalett',7,15,y9],['c3','Hall','Skaka mattor',14,10,y],['c4','Kök','Diska',1,10,y]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 h.sheet('Matsedel').splice(1);
 await pg.reload();await h.idle(1800);await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(800);
 const tel=!(await read('wallBoardOn()'));
 if(tel){
  const kl=pg.locator('.nt-r button.sen');assert.ok(await kl.count()>=2,'sena brickor ska ha klocka');
  assert.equal(await kl.first().locator('.nt-kl').count(),1,'klockan syns');
  assert.equal(await kl.first().evaluate(e=>getComputedStyle(e,'::after').display),'none','ingen orange prick');
  await h.shot('titta-brickor');
  await kl.first().click();await h.idle(600);
  const sh=pg.locator('.sheet-panel[data-form="titta"]');await sh.waitFor();
  const txt=await sh.innerText();assert.ok(/Sent/i.test(txt)&&txt.includes('Ringa vårdcentralen')&&txt.includes('Torka bänkar'),'bladet visar det sena: '+txt);
  assert.ok(!txt.includes('Betala hyran'),'bara det som är sent');
  await h.shot('titta-blad-sent');
  const n0=await sh.locator('.tt-k').count();await sh.locator('.tt-k').first().click();await h.idle(900);
  assert.equal(await sh.locator('.tt-k').count(),n0-1,'Klar tar bort raden');
  await sh.locator('.tt-g').first().click();await h.idle(700);
  assert.equal(await pg.locator('.sheet-panel[data-form="titta"]').count(),0,'raden stänger bladet');
  console.log('vy efter rad',await read('S.view'));assert.equal(await read('S.view'),'stad','raden leder till Städ');
  await pg.locator('#nav [data-act="nav"][data-id="oversikt"]').first().click();await h.idle(600);
 }
 // Inte sparat: fetch kastar som utan nät, bocka av något, vänta in molnet
 await pg.evaluate(()=>{window.__fetch=window.fetch;window.fetch=()=>Promise.reject(new TypeError('nät'))});
 await pg.evaluate(()=>window.__d("ACT.taskToggle('a4')"));await h.idle(800);
 await pg.waitForTimeout(11500);await h.idle(300);
 const av=pg.locator('.me-av').first();
 assert.equal(await av.getAttribute('data-act'),'titta','molnet byter vad profilknappen gör');
 await h.shot('titta-moln');
 await av.click();await h.idle(600);
 const sh2=pg.locator('.sheet-panel[data-form="titta"]');await sh2.waitFor();
 const t2=await sh2.innerText();assert.ok(t2.includes('Inte sparat')&&t2.includes('Bockade av Betala hyran'),'osparat visas: '+t2);
 await h.shot('titta-blad-osparat');
 await pg.evaluate(()=>{window.fetch=window.__fetch});await sh2.locator('[data-act="tittaSkicka"]').click();
 for(let i=0;i<30&&await read('OUTBOX.length');i++)await pg.waitForTimeout(500);
 assert.equal(await read('OUTBOX.length'),0,'skickat');await pg.waitForTimeout(1500);
 assert.equal(await av.getAttribute('data-act'),'settings','tillbaka till Inställningar');
 console.log('bladet efter sparat',(await pg.locator('.sheet-panel[data-form="titta"]').innerText().catch(()=>'stängt')).replace(/\n/g,' | '));
};
