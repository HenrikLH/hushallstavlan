// Dammsugaren: dammsug och mopp följer var sin tryckordning på kartan (Henrik 31/12). LS='{"haDemo":"1"}'
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.locator('#nav [data-id="oversikt"]').click();await h.idle(900);
 await pg.locator('main [data-act="nav"][data-id="hus"]').first().click();await h.idle(1500);
 await pg.locator('main .ha-ap[data-id="vacuum.dammsugare"]').click();await h.idle(1500);
 const R=JSON.parse(await pg.evaluate(()=>window.__d('JSON.stringify(haAppX().rum.slice(0,4).map(r=>r.id))')));
 const plan=()=>pg.evaluate(()=>window.__d('JSON.stringify((p=>({damm:p.damm,mopp:p.mopp,steg:p.steg.map(s=>s.typ+":"+s.rum.join(","))}))(haRobPlan(haAppX())))')).then(JSON.parse);
 const tryck=(lager,L)=>pg.evaluate(([lager,L])=>window.__d('(()=>{const x=haAppX();x.st="charging";x.plan=null;S.haLager="'+lager+'";['+L+'].forEach(id=>ACT.haLagerRum(id))})()'),[lager,L]);
 // bara mopp: R1, R3, R0
 await pg.evaluate(()=>window.__d('ACT.haRobRum("")'));await tryck('m',[R[1],R[3],R[0]]);
 let p=await plan();assert.deepEqual(p.mopp,[R[1],R[3],R[0]],'Mopp i tryckordning: '+JSON.stringify(p));
 // dammsug R0, R1, R2, sedan mopp R2, R0, R3
 await pg.evaluate(()=>window.__d('ACT.haRobRum("")'));await tryck('v',[R[0],R[1],R[2]]);await tryck('m',[R[2],R[0],R[3]]);
 p=await plan();assert.deepEqual(p.damm,[R[0],R[1],R[2]],'Dammsug i tryckordning: '+JSON.stringify(p));assert.deepEqual(p.mopp,[R[2],R[0],R[3]],'Mopp i egen tryckordning: '+JSON.stringify(p));
 // ta bort och lägg till igen: hamnar sist
 await tryck('m',[R[2],R[2]]);p=await plan();assert.deepEqual(p.mopp,[R[0],R[3],R[2]],'Omvalt rum sist: '+JSON.stringify(p));
 await h.idle(500);const nr=await pg.locator('main .ha-kn.mopp').allInnerTexts();console.log('PLAN',JSON.stringify(p),'NR',nr.join(','));
 await h.shot('tryckordning-mopp');
};
