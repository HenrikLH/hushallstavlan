// Rullande tavla (förslag ht.rull a/b, Henrik 11/12). LS='{"wall":"1","me":"","vaggmeny":"o","rull":"a","dev":"1"}' VP=1368x912 NOW=2026-10-19T07:30 SCENER=wx,dag
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()'),tm=await read('addDays(today(),1)'),y=await read('addDays(today(),-2)');
 const E=h.sheet('Händelser');E.push([t,'08.15–09.00','Tandläkare','Cornelia','app','r1',''],[t,'12.00–13.00','Lunch med Anna','Henrik','app','r2',''],[t,'16.30–17.30','Padel','Henrik','app','r3',''],[t,'19.30','Föräldramöte skolan','','app','r4',''],
  [tm,'07.45','Lämna bilen på service','Henrik','app','r5',''],[tm,'10.00–11.00','Yoga','Cornelia','app','r6',''],[tm,'18.30','Middag hos Lisa och Johan','','app','r7','']);
 const U=h.sheet('Uppgifter');U.push([false,'Betala elräkningen',t,'','','x1','egen',''],[false,'Ringa vårdcentralen',y,'','','x2','egen',''],[false,'Hämta paket på Ica',t,'','','x3','egen',''],[false,'Boka frisör',tm,'','','x4','egen','']);
 const C=h.sheet('Städ'),col=C[0],y9=await read('addDays(today(),-9)');C.splice(1);[['c1','Kök','Torka bänkar',1,10,y],['c2','Kök','Plocka ur diskmaskinen',1,5,y],['c3','Badrum','Städa toalett',7,15,y9],['c4','Vardagsrum','Dammsuga',7,20,y9],['c5','Sovrum','Byta lakan',14,15,y9]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 await pg.reload();await h.idle(1800);
 await pg.locator('[data-act="nav"][data-id="oversikt"]').first().click();await h.idle(1200);
 assert.ok(await pg.locator('.rl').count(),'rullande tavla saknas');
 const lst=await read('rullLista().map(x=>x[0]).join()');console.log('LISTA',lst,'DEL',await read('rullDel()'));
 const sc=(process.env.SCENER||lst).split(',');
 for(const k of sc){await read('(A.touch=0,'+(k==='del'||k==='ov'?'RL.k="'+(k==='del'?'ov':'del')+'",':'')+'rullGa("'+k+'"),1)');await h.idle(1600);
  assert.ok(await pg.locator('.rl-s.on[data-k="'+k+'"]').count(),'scen '+k+' syns inte');await h.shot('rl-'+(process.env.NAMN||'')+k)}
 // autobyte: spola fram tiden i scenen
 if((process.env.LS||'').includes('"rull":"a"')&&lst.includes(',')){const k0=await read('RL.k');await read('(A.touch=0,RL.e=999999,rullTick(),1)');await h.idle(900);const k1=await read('RL.k');assert.notEqual(k0,k1,'bytte inte scen');
  await pg.mouse.click(700,450);await h.idle(500);assert.ok(await read('rlPaus()'),'tryck ska pausa')}
};
