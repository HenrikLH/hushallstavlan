// Bilder för en gif av övergångarna (förslag rullande tavla). Ramar i shots/rlgif/
const fs=require('fs'),path=require('path');
module.exports=async(pg,h)=>{const read=s=>pg.evaluate(s=>window.__d(s),s),dir=path.join(h.OUT,'rlgif');fs.mkdirSync(dir,{recursive:true});let n=0;
 const t=await read('today()');const E=h.sheet('Händelser');E.push([t,'08.15–09.00','Tandläkare','Cornelia','app','r1',''],[t,'12.00–13.00','Lunch med Anna','Henrik','app','r2',''],[t,'16.30–17.30','Padel','Henrik','app','r3','']);
 await pg.reload();await h.idle(1800);await pg.locator('[data-act="nav"][data-id="oversikt"]').first().click();await h.idle(1000);
 const ram=async k=>{await pg.screenshot({path:path.join(dir,String(n++).padStart(3,'0')+'.png')})};
 for(const k of(process.env.SCENER||'wx,dag,ov').split(',')){await read('(A.touch=0,rullGa("'+k+'"),1)');for(let i=0;i<14;i++){await ram()}for(let i=0;i<6;i++){await pg.waitForTimeout(250);await ram()}}
};
