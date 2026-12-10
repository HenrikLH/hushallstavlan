// Dammsugaren: kartan numrerar moppningen i valordning när lagret Mop är valt (Henrik 6/12). LS='{"haDemo":"1"}'
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-id="oversikt"]').click();await h.idle(900);
 await pg.locator('main [data-act="nav"][data-id="hus"]').first().click();await h.idle(1500);
 await pg.locator('main .ha-ap[data-id="vacuum.dammsugare"]').click();await h.idle(1500);
 const R=JSON.parse(await pg.evaluate(()=>window.__d('JSON.stringify(haAppX().rum.slice(0,4).map(r=>r.id))')));
 // dammsug R0,R1,R2; moppa R2 först, sedan R0, sedan R3 (bara mopp)
 await pg.evaluate(R=>window.__d('(()=>{const x=haAppX();x.st="charging";x.plan=null;S.haRobRum=['+[R[0],R[1],R[2],R[3]]+'];S.haRobV={'+R[0]+':"vm",'+R[1]+':"v",'+R[2]+':"vm",'+R[3]+':"m"};render()})()'),R);await h.idle(300);
 // ordningen för mopp: tryckordningen i mopplagret
 await pg.evaluate(R=>window.__d('(()=>{S.haRobRum=['+[R[2],R[0],R[1],R[3]]+'];S.haLager="m";render()})()'),R);await h.idle(700);
 const nr=await pg.locator('main .ha-kn.mopp').allInnerTexts();
 assert.deepEqual(nr.map(t=>t.trim()).sort(),['1','2','3'],'Mopprummen numreras 1–3: '+nr);
 await pg.locator('main .ha-kn').first().scrollIntoViewIfNeeded();await h.idle(400);await h.shot('mopp-ordning');
 await pg.evaluate(()=>window.__d('(()=>{S.haLager="v";render()})()'));await h.idle(700);
 const nv=await pg.locator('main .ha-kn.damm').allInnerTexts();
 assert.deepEqual(nv.map(t=>t.trim()).sort(),['1','2','3'],'Dammsugning fortfarande 1–3');
 await h.shot('damm-ordning');
};
