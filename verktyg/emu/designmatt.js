// Designgranskning: öppnar alla vyer, mäter textstorlek, hörn, luft och tryckytor mot måtten i hushallstavlan-apple-design och tar helsidesbilder.
// Kör: LS='{"haDemo":"1"}' UT=/tmp/matt.json node verktyg/emu/run.js verktyg/emu/designmatt.js
const fs=require('fs');
module.exports=async(pg,h)=>{const ut={};
 const mat=async n=>{await pg.waitForTimeout(200);
  ut[n]=await pg.evaluate(()=>{const rot=[...document.querySelectorAll('.sheet-panel')].pop()||document.body,R=[],syn=e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return b.width>1&&b.height>1&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05&&!e.closest('svg')};
   const nm=e=>e.tagName.toLowerCase()+([...e.classList].slice(0,3).map(x=>'.'+x).join(''))+(e.dataset.act?'[act='+e.dataset.act+']':'');
   const vag=e=>{const p=[];let x=e;for(let i=0;i<3&&x&&x!==document.body;i++){p.unshift(nm(x));x=x.parentElement}return p.join(' > ')};
   for(const e of rot.querySelectorAll('*')){if(!syn(e))continue;const b=e.getBoundingClientRect(),s=getComputedStyle(e),o={v:vag(e),x:Math.round(b.x),y:Math.round(b.y+scrollY),w:Math.round(b.width),h:Math.round(b.height)};
    if([...e.childNodes].some(t=>t.nodeType===3&&t.textContent.trim())){o.fs=parseFloat(s.fontSize);o.fw=s.fontWeight;o.c=s.color;o.t=e.textContent.trim().slice(0,30);if(e.scrollWidth>e.clientWidth+1&&s.overflow!=='visible'&&s.textOverflow==='ellipsis')o.klipp=1}
    const yta=s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.backgroundImage!=='none'||parseFloat(s.borderTopWidth)>0||s.boxShadow!=='none';
    if(yta){o.yta=s.backgroundColor;o.r=[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius].map(parseFloat);o.p=[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].map(parseFloat)}
    if(e.matches('button,a,summary,input,select,[data-act],[role=button]'))o.tryck=1;
    if(o.fs||o.yta||o.tryck)R.push(o)}return R});
  const hh=await pg.evaluate(()=>document.documentElement.scrollHeight);await h.shot('m-'+n,hh<9000&&!process.env.VP)};
 const kl=async s=>{const e=pg.locator(s).first();if(!await e.count()){console.log('SAKNAS',s);return false}await e.evaluate(x=>{x.scrollIntoView({block:'center'});x.click()});await h.idle(400);return true};
 const d=s=>pg.evaluate(s=>window.__d(s),s);
 // Data så att vyerna inte är tomma
 {const st=h.sheet('Inställningar'),setRow=(k,v)=>{const r=st.find(x=>x[0]===k);if(r)r[1]=v;else st.push([k,v])},t=await d('today()'),p=n=>d('addDays(today(),'+n+')');
 setRow('fodelsedagar',JSON.stringify([{namn:'Leah',datum:'10-25',ar:2014},{namn:'Morfar',datum:'10-18',ar:1946},{namn:'Anna',datum:'10-30',ar:1990},{namn:'Erik',datum:'11-05',ar:1988}]));
 setRow('ekonomi',JSON.stringify({shared:[{id:'a',name:'Hyra',amount:9800,period:'månad'},{id:'b',name:'El',amount:900,period:'månad'}],personal:{}}));setRow('ekonomi_inkomst',JSON.stringify({'2026-10':{Henrik:34000,Cornelia:26000}}));
 const U=h.sheet('Uppgifter');U.splice(1);U.push([false,'Lägg in tidigare betalning',t,'','','a1','egen',''],[false,'Ringa vårdcentralen',await p(-2),'','','a3','egen',''],[false,'Betala hyran',t,'','','a4','egen',''],[false,'Boka tvättid',await p(3),'','','a5','egen','']);
 const C=h.sheet('Städ'),col=C[0];C.splice(1);for(const r of [['c1','Kök','Torka bänkar',2,10,await p(-9)],['c2','Badrum','Städa toalett',7,15,await p(-9)],['c3','Hall','Skaka mattor',14,10,await p(-2)],['c4','Kök','Diska',1,10,await p(-2)],['c5','Vardagsrum','Damma',7,15,await p(-3)]]){const row=Array(col.length).fill('');['id','room','title','freq','min','lastDone'].forEach((k,i)=>row[col.indexOf(k)]=r[i]);C.push(row)}
 await pg.reload();await h.idle(1500)}
 const V=(process.env.VYER||'').split(',').filter(Boolean),med=n=>!V.length||V.some(x=>n.startsWith(x));
 const nav=async(id,n)=>{if(!med(id))return;await d(`(ACT.nav('${id}'),render())`).catch(e=>console.log(id,e.message));await h.idle(800);await pg.evaluate(()=>scrollTo(0,0));await mat(n||id)};
 for(const v of ['oversikt','kalender','uppgifter','stad','hemmet','ekonomi','vader','fod','robot'])await nav(v);
 if(med('mat')){await d(`(ACT.nav('mat'),render())`);await h.idle(600);
 for(const t of ['vecka','inkop','recept','bank','efter']){await kl('[data-act="matTab"][data-id="'+t+'"]');await pg.evaluate(()=>scrollTo(0,0));await mat('mat-'+t)}}
 fs.writeFileSync(process.env.UT||'/tmp/matt.json',JSON.stringify(ut));
 if(!med('inst'))return;
 await kl('[data-act="settings"]');if(!await pg.locator('form[data-form="settings"]').count())await d('(ACT.settings(),render())');await h.idle(700);await mat('inst');
 const ks=await pg.evaluate(()=>[...document.querySelectorAll('.pref-section')].map(x=>x.dataset.k));console.log('sektioner',ks.join());
 for(const k of ks){if(await kl('[data-k="'+k+'"]>summary')){await mat('inst-'+k);await d('ACT.prefBack()').catch(()=>0);await h.idle(500)}}
 fs.writeFileSync(process.env.UT||'/tmp/matt.json',JSON.stringify(ut));
};
