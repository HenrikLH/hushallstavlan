// Ön sitter fast (Henrik 11/12): samma bredd för alla saker, följer inte fingret, bredden ändras mjukt när bubblan kommer/går.
// Kör: NOW=2026-10-20T17:30 LS='{"ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/o-fast.js   (GIF=1 sparar bildrutor)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await h.idle(1500);
 await r(`(D().tasks.push({id:'u1',title:'Lägg in tidigare betalning för bilförsäkringen i ekonomin',due:today(),done:false,who:''},{id:'u2',title:'Ring vårdcentralen',due:today(),done:false,who:''}),D().events.push({date:today(),time:'10:00–23:00',title:'Julmarknad i Värnamo'},{date:today(),time:'17:00–22:00',title:'Bandyträning'}),render(),1)`);await h.idle(800);
 await pg.click('#navx .nx-otop');await h.idle(900);await pg.click('#navx .nx-og .nx-hem');await h.idle(1500);
 const box=()=>r(`(()=>{const b=document.querySelector('#navx .nx-o').getBoundingClientRect();return[Math.round(b.left),Math.round(b.width),Math.round(b.top)]})()`);
 let k=0,spela=0;const fr=async()=>{if(!process.env.GIF)return;const x=await (await pg.$('#navx .nx-wrap')).boundingBox();await pg.screenshot({path:'verktyg/emu/shots/fast-'+String(k++).padStart(3,'0')+'.png',clip:{x:0,y:x.y-30,width:390,height:x.height+44}})};
 const film=async ms=>{const t=Date.now();while(Date.now()-t<ms)await fr()};
 const b0=await box();console.log('start',b0);await film(600);
 // dra åt vänster: nästa sak. Ön ska inte följa fingret och inte byta bredd
 const o=await (await pg.$('#navx .nx-otop')).boundingBox(),cx=o.x+o.width/2,cy=o.y+o.height/2;
 await pg.mouse.move(cx,cy);await pg.mouse.down();for(let i=1;i<=8;i++){await pg.mouse.move(cx-i*10,cy);if(i===6){const m=await box();assert.deepEqual(m,b0,'ön följer inte fingret');await fr()}}await pg.mouse.up();
 await film(1500);const b1=await box();console.log('efter svep',b1,await r(`document.querySelector('#navx .nx-otop b').textContent`));assert.deepEqual(b1,b0,'samma bredd för nästa sak');
 await pg.mouse.move(cx,cy);await pg.mouse.down();for(let i=1;i<=8;i++)await pg.mouse.move(cx-i*10,cy);await pg.mouse.up();await film(1500);
 console.log('nästa',await box(),await r(`document.querySelector('#navx .nx-otop b').textContent`));
 // bubblan försvinner och kommer tillbaka: ön ändrar bredd mjukt, vänsterkanten står still
 await r(`(window.__ev=D().events.splice(-2),NX.i=0,render(),1)`);await film(1200);const b2=await box();console.log('utan bubbla',b2);assert.equal(b2[0],14,'vänsterkanten står still');assert.equal(b2[1],362,'hela bredden utan bubbla');
 await r(`(D().events.push(...window.__ev),render(),1)`);await film(1200);const b3=await box();console.log('med bubbla',b3);assert.deepEqual(b3,b0,'tillbaka');
 await film(300)};
