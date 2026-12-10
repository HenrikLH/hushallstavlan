// Glasets styrka (reglage i Inställningar → Utseende när Glas är valt). Drar reglaget till 0, 60 och 100, kollar att korten byter fyllning
// och att texten har kontrast mot kortet (kortets fyllning lagd över sidans bakgrund) över hela skalan.
// Kör: LS='{"ovny":"h","glas":"1"}' node verktyg/emu/run.js verktyg/emu/glas-styrka.js   (THEME=dark för mörkt, VP=1368x912 LS med wall för väggen)
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s),wall=await r('S.wall');
 assert(await r(`document.documentElement.classList.contains('glas')`),'Glas valt');
 const kontrast=()=>r(`(()=>{const ps=c=>{const m=c.match(/[\\d.]+/g).map(Number);return c.startsWith('color(')?[m[0]*255,m[1]*255,m[2]*255,m[3]??1]:[m[0],m[1],m[2],m[3]??1]};
  const L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
  const cs=getComputedStyle(document.documentElement),bg=ps(cs.getPropertyValue('--lg-bg').trim().replace(/^#(..)(..)(..)$/,(_,a,b,c)=>'rgb('+[a,b,c].map(x=>parseInt(x,16))+')'));
  const kort=document.querySelector('.ot-c,.group');const k=ps(getComputedStyle(kort).backgroundColor),a=k[3],ef=[0,1,2].map(i=>k[i]*a+bg[i]*(1-a));
  const ink=ps(getComputedStyle(document.body).color),i2=ps(cs.getPropertyValue('--ink-2').trim().replace(/^#(..)(..)(..)$/,(_,a,b,c)=>'rgb('+[a,b,c].map(x=>parseInt(x,16))+')'));
  const K=(x,y)=>{const[p,q]=[L(x),L(y)].sort((a,b)=>b-a);return(p+.05)/(q+.05)};
  return{fyll:getComputedStyle(kort).backgroundColor,blur:getComputedStyle(kort).backdropFilter,ink:+K(ink,ef).toFixed(2),ink2:+K(i2,ef).toFixed(2)}})()`);
 const satt=async v=>{const s=pg.locator('input[data-input="glasS"]');await s.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},v);await h.idle(300)};
 const fore=JSON.parse(process.env.LS||'{}').glasS;if(fore!=null)assert.equal(await r(`document.documentElement.style.getPropertyValue('--lga')`)!=='',fore!=='60','sparad styrka gäller vid start');
 if(!wall&&fore==null){await pg.locator('[data-act="settings"]').first().click();await h.idle(600);await pg.locator('[data-k="pref-utseende"]>summary').click();await h.idle(700);
  assert.equal(await pg.locator('input[data-input="glasS"]').count(),1,'reglaget finns');await pg.locator('input[data-input="glasS"]').scrollIntoViewIfNeeded();await h.shot('glas-styrka-installningar');
  const res={};for(const v of [0,30,60,80,100]){await satt(v);res[v]=await kontrast();console.log('styrka',v,JSON.stringify(res[v]))}
  assert.equal(await r(`localStorage.getItem('ht.glasS')`),'100');await satt(60);assert.equal(await r(`localStorage.getItem('ht.glasS')`),null,'standard sparas inte');
  assert.notEqual(res[0].fyll,res[60].fyll);assert.notEqual(res[100].fyll,res[60].fyll);
  for(const v in res){assert(res[v].ink>=7,'texten '+v+': '+res[v].ink);assert(res[v].ink2>=4.5,'grå text '+v+': '+res[v].ink2)}
  await pg.locator('.pref-bk').click().catch(()=>{});await h.idle(300);await pg.locator('[data-act="sheetClose"]').first().click().catch(()=>{});await h.idle(600);
  await pg.locator('#nav [data-id="oversikt"]').first().click().catch(()=>r(`ACT.nav('oversikt')`))}else await pg.locator('#nav [data-id="oversikt"]').first().click().catch(()=>r(`ACT.nav('oversikt')`));
 await h.idle(1200);const k=await kontrast();console.log('oversikt',process.env.LS,JSON.stringify(k));assert(k.ink>=7&&k.ink2>=4.5,'kontrast på Översikt');await h.shot('glas-styrka-oversikt-'+(wall?'vagg-':'')+(process.env.THEME||'light')+'-'+(JSON.parse(process.env.LS||'{}').glasS||'std'));
};
