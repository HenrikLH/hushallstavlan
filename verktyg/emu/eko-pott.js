const assert=require('node:assert/strict');
// Ekonomi: Gemensam (pott + månadspeng) och Procentuell räknas parallellt. Valet ligger i Inställningar → Ekonomi.
// Var en utgift ligger och bekräftade överföringar gäller bara läget; beloppen är gemensamma. Sparande med dolt privat sparande.
module.exports=async(pg,h)=>{const c=async s=>{await pg.locator(s).first().click();await h.idle(400)};const rd=s=>pg.evaluate(s=>window.__d(s),s);
 const J=async s=>JSON.parse(await rd('JSON.stringify('+s+')'));const ps=await J('people()');
 await rd(`(()=>{const ps=people(),m=thisMonth();
  updJSON('ekonomi_inkomst',{},o=>{o[m]={[ps[0]]:32000,[ps[1]]:27000};return o});
  updJSON('ekonomi',{},o=>{o.shared=[{id:'h',name:'Hyra',amount:11800,period:'månad',ov:{a:11800,p:'månad',d:'28',t:'2026-10-01'}},{id:'el',name:'El',amount:900,period:'månad'},{id:'fb',name:'Försäkringar',amount:3600,period:'kvartal'}];
   o.personal={[ps[0]]:[{id:'g0',name:'Gym',amount:449,period:'månad'},{id:'c0',name:'CSN',amount:1450,period:'månad',ov:{a:1450,p:'månad',d:'28',t:'2026-10-01'}},{id:'s0',name:'Spotify',amount:129,period:'månad'},{id:'m0',name:'Mobil',amount:299,period:'månad'}],
    [ps[1]]:[{id:'g1',name:'Gym',amount:399,period:'månad'},{id:'c1',name:'CSN',amount:1100,period:'månad'},{id:'n1',name:'Netflix',amount:149,period:'månad'}]};
   o.spar=[{id:'sa',name:'Buffert',amount:2000,konto:'SEB',who:'shared'},{id:'sb',name:'Fonder',amount:1500,konto:'Avanza',who:'shared'},{id:'sc',name:'Indexfond',amount:500,konto:'Lysa',who:ps[1]},{id:'sd',name:'Privat pension',amount:800,konto:'Avanza',who:ps[0],dold:1}];
   o.matM={[m]:8000};return o});return 1})()`);
 await h.waitFlush();
 // valet i Inställningar → Ekonomi
 await c('[data-act="settings"]');
 await pg.evaluate(()=>{const d=document.querySelector('[data-k="pref-ekonomi"]');d.open=true;d.scrollIntoView()});await h.idle(400);
 assert.ok(await pg.locator('[data-act="ekoLage"][data-id="pott"]').count(),'reglaget saknas i Inställningar');
 await pg.evaluate(()=>document.querySelector('[data-act="ekoLage"][data-id="pott"]').click());await h.idle(500);
 assert.ok(await rd('ekoPott()'),'Gemensam slogs inte på');
 await h.shot('eko-installningar');
 await rd('(closeSheets(),render(),scrollTo(0,0),1)');await h.idle(600);
 await c('[data-act="nav"][data-id="hemmet"]');await c('.hem-kort button[data-id="ekonomi"]');
 if(await pg.locator('.pin').count())for(const k of '1912')await c('[data-act="pin"][data-id="'+k+'"]');
 assert.equal(await pg.locator('[data-act="ekoPottTgl"]').count(),0,'brytaren ligger kvar i Ekonomi');
 // månadspeng
 // (bladet anger numera lekpeng, se eko-budget.js; här sätts själva månadspengen)
 await rd(`(updJSON('ekonomi',{},o=>{o.mpM={[thisMonth()]:{'${ps[0]}':4500,'${ps[1]}':4000}};return o}),1)`);await h.idle(500);
 // CSN: betalas ur potten i Gemensam via bladet (Vem betalar → Gemensam); övriga via hållmenyn
 await rd(`ACT.ekoCost('c0',{dataset:{list:'${ps[0]}'}})`);await h.idle(400);
 await pg.evaluate(p=>{const b=document.querySelector('#overlay .bm[data-k="'+p+'"] input[value="potten"]');if(!b.offsetParent&&!b.closest('label').offsetParent)throw new Error('Betalas med syns inte');b.click()},ps[0]);
 await pg.evaluate(()=>document.querySelector('#overlay .tb.strong').click());await h.idle(500);
 if(await rd('S.sheet')==='ov')await rd('ACT.ovLater()');await h.idle(300);
 for(const [id,l] of [['g0',ps[0]],['g1',ps[1]],['c1',ps[1]]]){await rd(`ACT.ekoGem('${id}',{dataset:{list:'${l}'}})`);await h.idle(200)}
 await h.waitFlush();await h.idle(400);
 // CSN ligger kvar i Henriks lista och dras från hans konto; potten fyller på (raden Till Henriks fasta utgifter)
 const csn=await J(`ekoList('${ps[0]}').find(x=>x.id==='c0')`);assert.equal(csn.gem,1);assert.ok(csn.ov,'procentuella bekräftelsen försvann');
 assert.equal(await rd(`ovState(ekoList('${ps[0]}').find(x=>x.id==='c0'),'${ps[0]}')`),'ok','samma konto: bekräftelsen gäller i båda');
 await rd("(ACT.ekoSida('over'),1)");await h.idle(400);
 // bokstäverna: G för gemensamma pengar, personens initial annars
 const B=await pg.evaluate(()=>[...document.querySelectorAll('.ovs.bet')].map(b=>b.textContent));
 assert.ok(B.includes('G')&&B.includes('H')&&B.includes('C'),'bokstäver saknas: '+B.join(','));
 // Hyran ligger likadant i båda: bekräftelsen gäller
 assert.equal(await rd(`ovState(ekoList('shared')[0],'shared')`),'ok');
 const P=await J('pottCalc(thisMonth())');
 console.log('pott',JSON.stringify({tot:P.c.tot,fasta:P.fasta,pres:P.pres,mat:P.mat,spG:P.spG,mp:P.mpTot,kvar:P.kvar,per:P.per.map(x=>[x.p,x.peng,x.ut,x.kvar])}));
 assert.equal(P.per[0].kvar,4500-129-299-800);assert.equal(P.per[1].kvar,4000-149-500);
 // procentuell påverkas inte av placeringen, men beloppet följer med
 await rd("ACT.ekoLage('proc')");await h.idle(300);
 assert.equal(await rd(`ovState(ekoList('${ps[0]}').find(x=>x.id==='c0'),'${ps[0]}')`),'ok','procentuell fick notis från gemensam');
 assert.ok(await J(`ekoCalc(thisMonth()).per[0].own`)>=129+299+449+1450);
 await rd("ACT.ekoLage('pott')");await h.idle(300);
 // dolt sparande syns inte för den andra personen
 await rd(`(S.me='${ps[1]}',1)`);assert.ok(!(await J('sparList()')).some(x=>x.dold),'dolt syns för den andra');
 await rd(`(S.me='${ps[0]}',render(),1)`);await h.idle(500);
 await pg.waitForTimeout(3000);
 const top=async(sel,n)=>{await pg.evaluate(s=>{const e=document.querySelector(s);e&&e.scrollIntoView({block:'start'});scrollBy(0,-56)},sel);await h.idle(400);await h.shot(n)};
 await rd("(ACT.ekoSida(''),1)");await h.idle(400);await top('[data-ref="E1"],.mswitch','eko-1-korthet');
 await rd("(ACT.ekoSida('over'),1)");await h.idle(400);await top('.pott','eko-2-pott');
 assert.ok(/Till .*s fasta utgifter/.test(await pg.locator('.pott').innerText()),'påfyllningsraden saknas');
 await rd("(ACT.ekoSida('over'),1)");await h.idle(400);
 // ett märke per rad: tryck på märket bekräftar överföringen (pricken försvinner); låt en stå kvar
 for(let i=0;i<6;i++){const n=await pg.evaluate(()=>{const b=[...document.querySelectorAll('[data-ref="E5"] .ovs.bet.tap')];if(b.length<2)return 0;b[0].click();return b.length});if(!n)break;await h.idle(400)}
 assert.equal(await pg.locator('[data-ref="E5"] .ovs.bet.tap').count(),1,'trycket på märket bekräftade inte');
 // märket ska ligga mitt på titelraden och bokstaven mitt i cirkeln
 const MM=await pg.evaluate(()=>[...document.querySelectorAll('.ovs.bet')].map(b=>{const r=b.getBoundingClientRect(),t=b.closest('.cell').querySelector('.title'),tr=t.getBoundingClientRect(),lh=parseFloat(getComputedStyle(t).lineHeight)||tr.height,rg=document.createRange();rg.selectNodeContents(b.firstChild);const g=rg.getBoundingClientRect();
  return{t:b.textContent,dy:+((r.top+r.height/2)-(tr.top+lh/2)).toFixed(1),bx:+((g.left+g.width/2)-(r.left+r.width/2)).toFixed(1),by:+((g.top+g.height/2)-(r.top+r.height/2)).toFixed(1)}}));
 console.log('MARKE '+JSON.stringify(MM));
 for(const m of MM)assert.ok(Math.abs(m.dy)<=1&&Math.abs(m.bx)<=1&&Math.abs(m.by)<=1,'märket är inte centrerat: '+JSON.stringify(m));
 await top('[data-ref="E5"]','eko-6-henriks-fasta');
 await rd("(ACT.ekoSida('over'),1)");await h.idle(400);await top('[data-ref="E12"]','eko-3-manadspeng');
 await rd("(ACT.ekoSida(''),1)");await h.idle(400);await top('[data-ref="E13"]','eko-4-sammanfattning');
 // går inte ihop: höj månadspengen
 await rd(`updJSON('ekonomi',{},o=>{o.mpM[Object.keys(o.mpM)[0]]={'${ps[0]}':30000,'${ps[1]}':4000};return o})`);await h.idle(600);
 assert.ok(await pg.locator('[data-ref="E13"] .ek-fel').count(),'varningen syns inte');
 await top('[data-ref="E1"],.mswitch','eko-5-gar-inte-ihop');
 console.log('PASS eko-pott');
};
