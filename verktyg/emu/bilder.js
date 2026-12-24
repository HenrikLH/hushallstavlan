// Rätternas bilder och filterraden i Recept, avdelningarnas bild efter namnet i Inköp.
// Kör: NOW=2026-10-19T17:10:00+02:00 LS='{"haDemo":"1"}' node verktyg/emu/run.js verktyg/emu/bilder.js   (THEME=dark, LS med glas:1, VP=1368x912 + wall:1)
const assert=require('assert');
module.exports=async(pg,h)=>{const d=s=>pg.evaluate(s=>window.__d(s),s),topp=()=>pg.evaluate(()=>scrollTo(0,0));
 const I=h.sheet('Inköp'),ik=I[0];I.splice(1);const N=[['Morötter','1 kg',15],['Gul lök','1 kg',14],['Broccoli','500 g',22],['Kycklingfilé','900 g',99],['Mellanmjölk','1,5 l',19],['Riven ost','150 g',25],['Tortillabröd','8 st',20],['Kikärtor','2 burkar',18],['Fullkornsris','1 kg',30],['Frysta ärtor','500 g',17],['Diskmedel','1 st',24]];
 N.forEach(([n,q,k],i)=>{const row=Array(ik.length).fill(''),f=(re,v)=>{const j=ik.findIndex(x=>re.test(String(x)));if(j>=0)row[j]=v};f(/^(name|vara|namn)$/i,n);f(/^(qty|mängd)$/i,q);f(/^(price|pris)$/i,k);f(/^id$/i,'i'+i);f(/^(done|klar|köpt)$/i,i<4);f(/^(source|källa)$/i,'egen');row.__=0;I.push(row.slice(0,ik.length))});
 await pg.reload();await h.idle(1500);
 const nav=async v=>{await d(`(ACT.nav('${v}'),render())`);await h.idle(900);await topp()};
 await nav('mat');for(const k of ['vecka','inkop','recept','bank','efter']){await pg.locator('[data-act="matTab"][data-id="'+k+'"]').first().click();await h.idle(900);await topp();if(k==='inkop'){assert(await pg.locator('.shop-fold>span:first-child>.kb:last-child').count()>=5,'Avdelningens bild ska stå efter namnet');assert(await pg.locator('.kat-klar').count(),'Klart saknas')}if(k==='recept')assert(await pg.locator('.bcard .bimg svg.mb').count(),'Receptkortets bild saknas');await h.shot('mat-'+k,k==='inkop'||k==='vecka')}
 await pg.locator('[data-act="matTab"][data-id="recept"]').first().click();await h.idle(700);
 await pg.locator('.rc-fr [data-rc="batch"]').click();await h.idle(500);assert.equal(await d('recipeFilterCount()'),1);await h.shot('recept-filter');await pg.locator('.rc-fr [data-rc="clear"]').click();await h.idle(400);assert.equal(await d('recipeFilterCount()'),0);};
