// Att göra/Städ turas om (Henrik 4/12): visades Att göra senast visas Städ nästa gång, och tvärtom.
// Telefon: Översiktens växlare byter vid varje ny öppning. Båda: menyns Att göra öppnar det man inte såg senast.
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 const read=s=>pg.evaluate(s=>window.__d(s),s);
 const t=await read('today()');const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Byta däck',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',t,'','','a3','egen','']);
 const y9=await read('addDays(today(),-9)');
 const C=h.sheet('Städ'),col=C[0];C.splice(1);[['c1','Kök','Torka bänkar',2,10,y9],['c2','Badrum','Städa toalett',7,15,y9],['c3','Vardagsrum','Dammsuga',7,20,y9]].forEach(r=>{const row=Array(col.length).fill('');Object.assign(row,{[col.indexOf('id')]:r[0],[col.indexOf('room')]:r[1],[col.indexOf('title')]:r[2],[col.indexOf('freq')]:r[3],[col.indexOf('min')]:r[4],[col.indexOf('lastDone')]:r[5]});C.push(row)});
 await pg.reload();await h.idle(1800);
 const nav=async v=>{await pg.evaluate(()=>scrollTo(0,0));await h.idle(200);if(await pg.locator('.nav-mini.on').isVisible()){await pg.locator('.nav-mini.on').click();await h.idle(400)}await pg.locator('#nav [data-act="nav"][data-id="'+v+'"]').first().click();await h.idle(800)};
 const wall=await read('wallBoardOn()');
 const n=await read("(()=>{const cp=cleanPlan();return[upgDag().idag.length,[...cp.routines,...cp.doneRot,...cp.todo].filter(x=>!doneToday(x)).length]})()");
 console.log('kvar idag gora/stad',n);assert.ok(n[0]&&n[1],'både att göra och städ behövs för testet');
 const ov=()=>nav('oversikt');
 const flik=async()=>{await nav('uppgifter');return read('S.view')};
 // menyn: växlar varje gång man kommer från en annan vy
 const seq=[];for(let i=0;i<4;i++){await ov();seq.push(await flik());if(i<2)await h.shot('meny-'+(i+1)+'-'+seq[i])}
 console.log('menyn',seq);assert.deepEqual(seq.slice(1),[seq[0]==='stad'?'uppgifter':'stad',seq[0],seq[0]==='stad'?'uppgifter':'stad']);
 // trycker man om på Att göra i menyn byter det inte bort det man står i
 await nav('uppgifter');
 if(seq[3]==='stad')assert.equal(await read('S.view'),'uppgifter','tryck i Städ ger Uppgifter som förut');
 await h.shot('flik-'+(await read('S.view')));
 if(!wall&&await read("document.documentElement.classList.contains('skog')")){
  const sel=async()=>{await ov();return pg.locator('.ot-flik [aria-selected="true"]').first().getAttribute('data-id')};
  const o=[];for(let i=0;i<3;i++){await pg.reload();await h.idle(1500);o.push(await sel())}
  console.log('översikt',o);assert.ok(o[0]!==o[1]&&o[1]!==o[2],'växlaren ska turas om vid ny öppning');
  const f1=await sel();await ov();assert.equal(await sel(),f1,'samma öppning ska inte byta');
  await pg.locator('.ot-gora').first().evaluate(e=>e.scrollIntoView({block:'center'}));await h.shot('oversikt-'+f1);
 }
};
