// Fireplace: video på TV:n. Scenen med fältet kanal_url är en vanlig scen; adressen skrivs in i scenens blad.
//   LS='{"dev":"1","haUrl":"https://falsk.example"}' node verktyg/emu/run.js verktyg/emu/fireplace.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('[data-act="settings"]').first().click();await h.idle(600);
 const knapp=pg.locator('[data-act="haTest"]');
 if(!await knapp.isVisible()){await pg.locator('#overlay').getByText('Utvecklarläge',{exact:true}).first().click();await h.idle(700)}
 await knapp.click();await h.idle(900);
 const sc=pg.locator('main [data-id="script.fireplace"][data-act$="Scen"]').first();
 assert.equal(await sc.count(),1,'Fireplace syns som scen');
 assert.match(await sc.innerText(),/Fireplace/);
 await sc.click();await h.idle(900);
 const f=pg.locator('#overlay input[name="havid"]');
 assert.equal(await f.count(),1,'Utan adress öppnas bladet med adressfältet');
 await f.fill('youtu.be/mSX3OyW9Rao');await pg.locator('#overlay [data-act="haVidSpara"]').click();await h.idle(700);
 assert.equal(await pg.locator('#overlay input[name="havid"]').inputValue(),'https://www.youtube.com/watch?v=mSX3OyW9Rao','Länken görs om till en watch-länk');
 await h.shot('fireplace-blad');
 await pg.locator('#overlay [data-act="sheetClose"]').first().click();await h.idle(700);
 await sc.click();await h.idle(500);
 assert.match(await pg.locator('body').innerText(),/Startar videon på TV:n/,'Scenen startar videon');
 assert.equal(await pg.locator('#overlay input[name="havid"]').count(),0,'Bladet öppnas inte när adressen finns');
 await h.shot('fireplace-scen');
 // håll in: scenens blad har också adressen
 await sc.dispatchEvent('pointerdown');await pg.waitForTimeout(1300);await sc.dispatchEvent('pointerup');await h.idle(900);
 assert.equal(await pg.locator('#overlay input[name="havid"]').inputValue().catch(()=>''),'https://www.youtube.com/watch?v=mSX3OyW9Rao','Håll in visar adressen');
 await h.shot('fireplace-hall');
};
