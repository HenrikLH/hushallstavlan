// Telefonens ö (Henrik 11/12): svart, rullande text, prickar/"1 till" i stället för orange 2:a + "+1". Öppnar Översikt genom att klicka.
// Kör: LS='{"ovny":"h","navx":"o"}' node verktyg/emu/run.js verktyg/emu/o-telefon.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 await h.idle(1500);
 // som i Henriks telefon: två uppgifter idag (lång text) och en robot som städar
 await r(`(D().tasks.push({id:'u1',title:'Lägg in tidigare betalning för bilförsäkringen i ekonomin',due:today(),done:false,who:''},{id:'u2',title:'Ring vårdcentralen',due:today(),done:false,who:''}),D().events.push({date:today(),time:'10:00–23:00',title:'Julmarknad i Värnamo'},{date:today(),time:'17:00–22:00',title:'Bandyträning'}),render(),1)`);await h.idle(800);
 await pg.click('#navx .nx-otop');await h.idle(900);await pg.click('#navx .nx-og .nx-hem');await h.idle(1500);
 assert.equal(await r(`S.view`),'oversikt','Översikt öppnad via ön');
 const info=await r(`(()=>{const o=document.querySelector('#navx .nx-otop');return{txt:o.innerText,em:!!o.querySelector('em'),fler:!!o.querySelector('.nx-fler'),pr:o.querySelectorAll('.nx-pr i').length,till:(o.querySelector('.nx-till')||{}).textContent||'',rull:o.querySelectorAll('.rull').length,bg:getComputedStyle(document.querySelector('#navx .nx-o')).backgroundColor}})()`);
 console.log('ö:',JSON.stringify(info));
 assert.equal(info.fler,false,'inget "+1"');assert.equal(info.bg,process.env.THEME==='dark'?'rgb(0, 0, 0)':'rgb(255, 255, 255)','ön följer ljust/mörkt');
 const zoom=async n=>{const x=await (await pg.$('#navx .nx-wrap')).boundingBox();await pg.screenshot({path:'verktyg/emu/shots/'+n+'.png',clip:{x:0,y:x.y-90,width:390,height:x.height+104}})};
 await zoom('o-tel-zoom-a');await pg.waitForTimeout(4500);await zoom('o-tel-zoom-b');
 await h.shot('o-tel-1-oversikt');
 // texten ska fortsätta rulla efter första varvet, även när sidan ritas om (Henrik 11/12)
 const per=await r(`(()=>{const a=document.querySelector('#navx .rull>span').getAnimations()[0];return a?a.effect.getTiming().duration:0})()`);assert.ok(per>0,'rullningen finns');
 await pg.waitForTimeout(per+300);await r(`(render(),loopSync(),1)`);
 const tx=()=>r(`(()=>{const e=document.querySelector('#navx .rull>span');return e?getComputedStyle(e).transform:'saknas'})()`);const t1=await tx();await pg.waitForTimeout(per*.3);const t2=await tx();await pg.waitForTimeout(per*.2);const t3=await tx();
 console.log('rullar efter varv 1:',t1,t2,t3);assert.ok(new Set([t1,t2,t3]).size>1,'texten rullar vidare efter första varvet');
 if(process.env.GIF)for(let k=0;k<45;k++){await zoom('gif-'+String(k).padStart(2,'0'));await pg.waitForTimeout(150)}
 // svep åt sidan: nästa sak, prickarna följer
 if(info.pr){await r(`(ACT.navxNx?ACT.navxNx(1):0,1)`)}
 await pg.click('#navx .nx-otop');await h.idle(1000);await h.shot('o-tel-2-oppen');
 await r(`(ACT.navxO(),1)`);await h.idle(800)};
