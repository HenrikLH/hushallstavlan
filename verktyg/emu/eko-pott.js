const assert=require('node:assert/strict');
// Ekonomi med gemensam pott: all inkomst i potten, månadspeng per person, egna utgifter delas från gemensamt eller går på månadspengen.
module.exports=async(pg,h)=>{const c=async s=>{await pg.locator(s).first().click();await h.idle(400)};const rd=s=>pg.evaluate(s=>window.__d(s),s);
 const ps=JSON.parse(await rd('JSON.stringify(people())'));
 // exempeldata: inkomster, gemensamma och egna utgifter
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{o.shared=[{id:'h',name:'Hyra',amount:11800,period:'månad'},{id:'el',name:'El',amount:900,period:'månad'},{id:'fb',name:'Försäkringar',amount:3600,period:'kvartal'}];
   o.personal={[ps[0]]:[{id:'g0',name:'Gym',amount:449,period:'månad'},{id:'c0',name:'CSN',amount:1450,period:'månad'},{id:'s0',name:'Spotify',amount:129,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],
    [ps[1]]:[{id:'g1',name:'Gym',amount:399,period:'månad'},{id:'c1',name:'CSN',amount:1100,period:'månad'},{id:'n1',name:'Netflix',amount:149,period:'månad'}]};
   o.matM={[m]:8000};return o});return 1})()`);
 await h.waitFlush();
 await c('[data-act="nav"][data-id="hemmet"]');await c('.hem-kort button[data-id="ekonomi"]');
 if(await pg.locator('.pin').count())for(const k of '1912')await c('[data-act="pin"][data-id="'+k+'"]');
 // slå på gemensam pott
 await c('[data-act="ekoPottTgl"]');
 assert.ok(await rd('ekoPott()'),'potten slogs inte på');
 // månadspeng via bladet
 await rd("ACT.ekoMp()");await h.idle(400);assert.equal(await rd('S.sheet'),'mpeng');
 await pg.fill('#overlay input[name="p0"]','4000');await pg.fill('#overlay input[name="p1"]','4000');
 await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 // gym och CSN delas från gemensamt: Henriks CSN via bladet, resten via hållmenyns ruta
 await rd(`ACT.ekoCost('c0',{dataset:{list:'${ps[0]}'}})`);await h.idle(400);
 assert.ok(await pg.locator('#overlay .gem-pick').isVisible(),'Betalas från syns inte');
 await pg.evaluate(()=>document.querySelector('#overlay input[name="gem"][value="1"]').click());await h.idle(300);await h.shot('eko-pott-blad');
 await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 if(await rd('S.sheet')==='ov')await rd('ACT.ovLater()');await h.idle(300);
 for(const [id,l] of [['g0',ps[0]],['g1',ps[1]],['c1',ps[1]]]){await rd(`ACT.ekoGem('${id}',{dataset:{list:'${l}'}})`);await h.idle(200)}
 await h.waitFlush();await h.idle(500);
 const P=JSON.parse(await rd('JSON.stringify(pottCalc(thisMonth()))'));
 console.log('pott',JSON.stringify({tot:P.c.tot,ut:P.ut,gemP:P.gemP,mp:P.mpTot,kvar:P.kvar,per:P.per.map(x=>[x.p,x.peng,x.ut,x.kvar])}));
 assert.equal(P.gemP,449+1450+399+1100);assert.equal(P.per[0].kvar,4000-129-299);assert.equal(P.per[1].kvar,4000-149);
 assert.ok(await pg.locator('[data-ref="E11"],.pott').count(),'pott-rutan saknas');
 await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{const e=document.querySelector('.pott');e&&e.scrollIntoView({block:'start'});scrollBy(0,-60)});await h.idle(400);
 await h.shot('eko-pott-1');
 await pg.evaluate(()=>{const e=document.querySelector('[data-ref="E12"]')||document.querySelectorAll('.eko-people')[0];e&&e.scrollIntoView({block:'start'});scrollBy(0,-50)});await h.idle(400);
 await h.shot('eko-pott-2');
 await h.shot('eko-pott-hel',true);
 // Hemmet-kortet
 await pg.evaluate(()=>scrollTo(0,0));await h.idle(300);await c('[data-act="nav"][data-id="hemmet"]');
 await pg.evaluate(()=>{const e=document.querySelector('.hem-kort');e&&e.scrollIntoView({block:'center'})});await h.idle(400);
 await h.shot('eko-pott-hemmet');
 console.log('PASS eko-pott');
};
