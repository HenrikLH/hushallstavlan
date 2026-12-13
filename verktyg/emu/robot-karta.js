// Dammsugarens karta som planritning (mjuka rum, väggar, robot och docka). Med KARTA=/sökväg/till/robotkarta.png används en riktig
// Roborock-bild i stället för demokartan (rummens rutor räknas ut ur bildens färger). Telefon och vägg, ljust och mörkt.
//   LS='{"haDemo":"1"}' [KARTA=…png] node verktyg/emu/run.js verktyg/emu/robot-karta.js
const assert=require('node:assert/strict'),fs=require('fs');
module.exports=async(pg,h)=>{
 const K=process.env.KARTA;
 if(K){await pg.route(/\/karta\?/,r=>r.fulfill({status:200,contentType:'image/png',body:fs.readFileSync(K)}))}
 await pg.locator('#nav [data-id="oversikt"]').click();await h.idle(900);
 await pg.locator('main [data-act="nav"][data-id="hus"]').first().click();await h.idle(1200);
 if(K)await pg.evaluate(()=>window.__d(`(()=>{const a=haData().apparater.find(x=>x.typ==='robot');a.karta='vacuum.karta';a.kartaV='t';delete a.dockPx;
  a.rum=[[16,'Vardagsrum',[536,592,1002,1222],1],[17,'Hall',[536,300,886,590]],[18,'Sovrum',[916,580,1206,938],1],[19,'Kök',[884,392,1170,562]],[20,'Entré',[392,432,534,598]],[21,'Kök 2',[1172,392,1282,562]]].map(([id,n,b,st],i)=>({id,n,b,stor:!!st,m2:Math.round((b[2]-b[0])*(b[3]-b[1])*1.56e-4*.75),sv:Date.now()/1e3-864e5*(i+1)/1e3,iv:3,im:7}));HA.km=null;render()})()`));
 await pg.locator('main .ha-ap[data-id="vacuum.dammsugare"]').click();await h.idle(1500);
 await pg.locator('main .ha-karta img').waitFor({timeout:8000});await h.idle(800);
 const info=JSON.parse(await pg.evaluate(()=>window.__d('JSON.stringify({n:HA.km.rum.length,fo:!!HA.km.fo,rob:HA.km.fo&&HA.km.fo.rob})')));
 console.log('karta',JSON.stringify(info));if(!process.env.FORE)assert.ok(info.fo,'Kartan ritades som planritning');
 await pg.locator('main .ha-karta').scrollIntoViewIfNeeded();await h.idle(300);await h.shot('robot-karta');
 // tryck på ett rum: övriga tonas ned, ordningsnumret syns
 const R=JSON.parse(await pg.evaluate(()=>window.__d('JSON.stringify({crop:HA.km.crop,rum:HA.km.rum.map(r=>({id:r.id,cx:r.cx,cy:r.cy}))})')));
 const r=R.rum[0],b=await pg.locator('main .ha-karta img').boundingBox();await pg.mouse.click(b.x+(r.cx-R.crop[0])/R.crop[2]*b.width,b.y+(r.cy-R.crop[1])/R.crop[3]*b.height);await h.idle(700);
 if(!await pg.evaluate(()=>window.__d('(S.haRobRum||[]).length'))){await pg.evaluate(id=>window.__d('S.haRobRum=['+id+'];render()'),r.id);await h.idle(700)}
 await pg.locator('main .ha-karta').scrollIntoViewIfNeeded();await h.shot('robot-karta-vald');
};
