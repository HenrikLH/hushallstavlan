// Illustrationerna: Ikväll på Översikt (Laga öppnar matlagningsläget), rummen i Städ, uppgifternas bilder, tom lista, filterraden i Recept och avdelningarna i Inköp.
// Kör: NOW=2026-10-19T17:10:00+02:00 LS='{"haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/bilder.js   (THEME=dark, LS med glas:1, VP=1368x912 + wall:1)
const assert=require('assert');
module.exports=async(pg,h)=>{const d=s=>pg.evaluate(s=>window.__d(s),s),W=await d('S.wall'),tel=!W,topp=()=>pg.evaluate(()=>scrollTo(0,0));
 const t=await d('today()'),p=n=>d('addDays(today(),'+n+')');
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Betala hyran',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',await p(-2),'','','a2','egen',''],[false,'Köp jord till krukorna',t,'','','a3','egen',''],[false,'Boka tvättid',await p(3),'','','a4','egen',''],[false,'Skriv till Katarina',await p(4),'','','a5','egen',''],[false,'Fundera på semestern','','','','a6','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);
 for(const r of [['c1','Kök','Torka bänkar',2,10,-9],['c2','Toalett','Städa toalett',7,15,-9],['c3','Hall','Skaka mattor',14,10,-2],['c4','Kök','Diska',1,10,-2],['c5','Vardagsrum','Damma',7,15,-3],['c6','Sovrum','Byt lakan',14,15,-24],['c7','Hundar','Tvätta filtar',14,10,-1],['c8','Alla rum','Dammsug',7,25,-10]]){const row=Array(col.length).fill('');r[5]=await p(r[5]);['id','room','title','freq','min','lastDone'].forEach((k,i)=>row[col.indexOf(k)]=r[i]);C.push(row)}
 const I=h.sheet('Inköp'),ik=I[0];I.splice(1);const N=[['Morötter','1 kg',15],['Gul lök','1 kg',14],['Broccoli','500 g',22],['Kycklingfilé','900 g',99],['Mellanmjölk','1,5 l',19],['Riven ost','150 g',25],['Tortillabröd','8 st',20],['Kikärtor','2 burkar',18],['Fullkornsris','1 kg',30],['Frysta ärtor','500 g',17],['Diskmedel','1 st',24]];
 N.forEach(([n,q,k],i)=>{const row=Array(ik.length).fill(''),f=(re,v)=>{const j=ik.findIndex(x=>re.test(String(x)));if(j>=0)row[j]=v};f(/^(name|vara|namn)$/i,n);f(/^(qty|mängd)$/i,q);f(/^(price|pris)$/i,k);f(/^id$/i,'i'+i);f(/^(done|klar|köpt)$/i,i<4);f(/^(source|källa)$/i,'egen');row.__=0;I.push(row.slice(0,ik.length))});
 await pg.reload();await h.idle(1500);
 const nav=async v=>{await d(`(ACT.nav('${v}'),render())`);await h.idle(900);await topp()};
 await nav('oversikt');
 if(tel){assert(await pg.locator('.ot-mid .dr-th svg.mb').count(),'Ikväll saknar bild');await h.shot('oversikt',1);
  const L=pg.locator('.ot-mid [data-act="cook"]');if(await L.count()){await L.click();await h.idle(800);assert(await d('!!S.cook'),'Laga öppnar inte matlagningsläget');await h.shot('laga');await d('ACT.cookClose()');await h.idle(600);assert.equal(await d('S.view'),'oversikt')}else console.log('ingen Laga-knapp')}else await h.shot('oversikt');
 await nav('uppgifter');assert(await pg.locator('.ub-pengar').count(),'Uppgiftens bild saknas');await h.shot('uppgifter',1);
 if(tel)await nav('stad');assert.equal(await pg.locator('main .sx-ringar .rb').count(),7);
 await h.shot('stad',tel);await pg.locator('main .sx-ringar').evaluate(e=>e.scrollIntoView({block:'center'}));await h.idle(300);await h.shot('stad-rum');
 await pg.locator('main .sx-ringar button',{hasText:'Kök'}).click();await h.idle(900);await h.shot('stad-blad');await d('(S.sheet=null,render())');await h.idle(600);
 await nav('mat');for(const k of ['vecka','inkop','recept','bank','efter']){await pg.locator('[data-act="matTab"][data-id="'+k+'"]').first().click();await h.idle(900);await topp();await h.shot('mat-'+k,k==='inkop'||k==='vecka')}
 await pg.locator('[data-act="matTab"][data-id="recept"]').first().click();await h.idle(700);
 await pg.locator('.rc-fr [data-rc="batch"]').click();await h.idle(500);assert.equal(await d('recipeFilterCount()'),1);await h.shot('recept-filter');await pg.locator('.rc-fr [data-rc="clear"]').click();await h.idle(400);assert.equal(await d('recipeFilterCount()'),0);
 for(const x of ['a1','a2','a3','a4','a5','a6']){await d(`(D().tasks.find(x=>x.id==='${x}').done=true)`)}
 await d("(presUpg().forEach(x=>ACT.presKopt(x.id)),0)");await nav('uppgifter');await h.idle(500);assert(await pg.locator('.lugn').count(),'Bilden för tom lista saknas');await h.shot('klart')};
