// Designvalet Ren: går att välja och välja bort i Inställningar, sidorna är utan kort och landskap, inget rinner ut i sidled och texten har kontrast (AA).
// Kör: LS='{"haDemo":"1","ovny":"h","ren":"1"}' REDUCED=1 node verktyg/emu/run.js verktyg/emu/ren.js   (THEME=dark, VP=1368x912 + wall:1). Dagar utanför månaden och personernas egna färger räknas inte.
const assert=require('assert');
module.exports=async(pg,h)=>{const d=s=>pg.evaluate(s=>window.__d(s),s),W=await d('S.wall');await h.idle(900);
 const har=()=>pg.evaluate(()=>document.documentElement.classList.contains('ren'));assert(await har(),'html.ren saknas');
 const kontrast=()=>pg.evaluate(()=>{const P=s=>{const m=s.match(/[\d.]+/g).map(Number);return[m[0],m[1],m[2],m[3]==null?1:m[3]]},L=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]},bl=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1),fel=[];
  for(const e of document.querySelectorAll('main *,.sheet-panel *,#nav *')){if(e.closest('svg,.wxC-sc,.bimgw,.bq,[disabled],.done,.nej,.cal-d.out,.me-av')||![...e.childNodes].some(t=>t.nodeType===3&&t.textContent.trim()))continue;const b=e.getBoundingClientRect(),s=getComputedStyle(e);if(b.width<2||b.height<2||s.visibility==='hidden')continue;
   const K=[];let x=e,bild=0,op=1;while(x){const c=getComputedStyle(x);op*=+c.opacity;if(c.backgroundImage!=='none')bild=1;const p=P(c.backgroundColor);if(p[3]>0){K.push(p);if(p[3]===1)break}x=x.parentElement}if(bild||op<.3)continue;
   let g=[255,255,255,1];for(const p of K.reverse())g=bl(p,g);const t=P(s.color);t[3]*=op;const a=L(bl(t,g)),q=L(g),k=(Math.max(a,q)+.05)/(Math.min(a,q)+.05),stor=parseFloat(s.fontSize)>=24||parseFloat(s.fontSize)>=18.6&&+s.fontWeight>=700;if(k<(stor?3:4.5))fel.push(k.toFixed(1)+' '+e.textContent.trim().slice(0,24)+' .'+[...e.classList].join('.')+' < .'+(e.parentElement.className||e.parentElement.tagName))}
  return[...new Set(fel)]});
 let n=0;
 for(const v of ['oversikt','uppgifter','stad','kalender','hemmet','mat','fod','vader','ekonomi']){await d(`(ACT.nav('${v}'),render())`);await h.idle(700);await pg.evaluate(()=>scrollTo(0,0));
  const b=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(b<=1,v+' är '+b+' px för bred');
  if(!W&&v!=='vader')assert.equal(await pg.evaluate(()=>[...document.querySelectorAll('main .group')].filter(e=>getComputedStyle(e).boxShadow!=='none'||parseFloat(getComputedStyle(e).borderTopWidth)>0).length),0,v+' har kort med skugga eller kant');
  const k=await kontrast();n+=k.length;if(k.length)console.log('KONTRAST',v,k.length,JSON.stringify(k.slice(0,12)));await h.shot('ren-'+v)}
 for(const t of W?[]:['inkop','recept']){await d("(ACT.nav('mat'),render())");await pg.locator('[data-act="matTab"][data-id="'+t+'"]').first().click();await h.idle(700);const k=await kontrast();n+=k.length;if(k.length)console.log('KONTRAST',t,k.length,JSON.stringify(k.slice(0,12)));await h.shot('ren-'+t)}
 assert.equal(n,0,'text med för låg kontrast, se raderna KONTRAST');
 // Menyradens markering ligger på den valda fliken
 if(!await d('sidoOn()')){await pg.reload();await h.idle(1500);const x=await pg.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect().x;return Math.abs(r('#nav .nav-pill')-r('#nav [aria-current="page"]'))});assert(x<2,'markeringen i menyraden ligger '+x+' px fel')}
 // Valet: Skog och tillbaka
 const land=()=>pg.evaluate(()=>{const e=document.querySelector('.ot-head .ot-land');return!!e&&getComputedStyle(e).display!=='none'});
 await d("(ACT.nav('oversikt'),render())");await h.idle(500);if(!W)assert(!await land(),'landskapet syns i Ren');
 await d("ACT.uiVersion('h')");await h.idle(500);assert(!await har());if(!W)assert(await land(),'landskapet saknas i Skog');
 await d("ACT.uiVersion('re')");await h.idle(500);assert(await har());await pg.reload();await h.idle(900);assert(await har(),'valet sparas inte')};
