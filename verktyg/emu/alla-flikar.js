// Röktest: klickar på varje flik och undersida en gång, som en människa, och tar en bild av varje.
// Kör: node verktyg/emu/run.js verktyg/emu/alla-flikar.js   (avslutas med kod 1 om något kraschar eller en knapp saknas)
// Väggtavlan: LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/alla-flikar.js
module.exports=async(pg,h)=>{
 const fel=m=>{console.log('PAGEERROR '+m);process.exitCode=1};
 // Telefonen utan menyrad (#navx, ht.navx hem/kort/o): delarna nås via Översikt-knappen eller den levande knappen och genvägarna där
 const NXV=['oversikt','mat','kalender','uppgifter','hemmet'],nxOn=async()=>!!(await pg.locator('#navx').count()),nxL=()=>pg.evaluate(()=>document.querySelector('#navx .nx-o')?'o':localStorage.getItem('ht.navx')||'');
 const vy=()=>pg.evaluate(()=>document.body.dataset.view);
 const tr=async s=>{const m=s.match(/^(?:#nav )?\[data-act="nav"\]\[data-id="([^"]+)"\]$/);if(!m||!NXV.includes(m[1])||!await nxOn())return s;const L=await nxL();
  if(L==='o'){await pg.locator('#navx .nx-otop').click();await h.idle(600);return '#navx .nx-og [data-id="'+m[1]+'"]'}
  if(await vy()!=='oversikt'){await pg.locator('#navx .nx-dhem').click();await h.idle(700)}
  return m[1]==='oversikt'?null:L==='kort'?'.nx-chips [data-id="'+m[1]+'"]':'.nx-tiles [data-id="'+m[1]+'"]'};
 const klick=async(sel,namn)=>{sel=await tr(sel);if(sel===null){await h.idle(300);return h.shot(namn)}const el=await pg.$(sel);if(!el)return fel('knappen saknas: '+sel+' ('+namn+')');
  // ritades sidan om mellan sökning och klick (knappen byttes ut) letar vi upp den igen en gång
  const tryck=async e=>{if(/\.back\b/.test(sel)&&!await e.isVisible()){await e.evaluate(x=>x.click());return}await e.scrollIntoViewIfNeeded({timeout:1000});await e.click({timeout:2000})};
  try{await tryck(el)}catch(e){const ny=/not attached/.test(e.message)&&await pg.$(sel);try{if(!ny)throw e;await h.idle(300);await tryck(ny)}catch(e2){return fel('gick inte att klicka: '+sel+' ('+namn+'): '+e2.message)}}
  await h.idle(700);
  const b=await pg.evaluate(()=>{const x=[...document.querySelectorAll('.banner')].find(y=>/Något gick fel/.test(y.textContent));return x?x.textContent:''});
  if(b)fel('(banner) '+namn+': '+b);await h.shot(namn)};
 for(const v of ['oversikt','mat','kalender','uppgifter','hemmet'])await klick('#nav [data-act="nav"][data-id="'+v+'"]','vy-'+v);
 // Ekonomi ligger under Hemmet
 if(await pg.locator('#nav.sido .nav-x').count()){await klick('#nav [data-act="nav"][data-id="ekonomi"]','vy-ekonomi');await klick('#nav [data-act="nav"][data-id="fod"]','vy-fod');await klick('#nav [data-act="nav"][data-id="hemmet"]','tillbaka-hemmet')}else if(await pg.locator('#navx .nx-otop').count()){await klick('#navx .nx-otop','o-oppna');await klick('#navx .nx-og [data-id="ekonomi"]','vy-ekonomi');await klick('#navx .nx-otop','o-oppna2');await klick('#navx .nx-og [data-id="fod"]','vy-fod');await klick('#navx .nx-otop','o-oppna3');await klick('#navx .nx-og [data-id="hemmet"]','tillbaka-hemmet')}else{await klick('#main [data-act="nav"][data-id="ekonomi"]','vy-ekonomi');await klick('#main .back[data-id="hemmet"]','tillbaka-hemmet')}
 await klick('#nav [data-act="nav"][data-id="uppgifter"]','uppgifter');
 // Väggen (Henrik 4/12, A): Uppgifter och Städ sida vid sida, ingen växlare
 if(await pg.evaluate(()=>window.__d('gsSida()'))){if(!await pg.locator('.gs2 .gs-u').count()||!await pg.locator('.gs2 .gs-s').count())fel('Uppgifter och Städ saknas sida vid sida');await klick('.gs-s [data-act="cleanAdd"]','gs-ny-syssla');await pg.evaluate(()=>window.__d("(S.sheet=null,render())"));await h.idle(400)}else{
 for(const t of ['stad','lista','stad'])await klick('[data-act="taskTab"][data-id="'+t+'"]','attgora-'+t);
 // Att göra i menyraden turas om (Henrik 4/12): senast Städ ger Uppgifter, utom när Uppgifter är tomt idag och Städ inte (gsNasta)
 await klick('#nav [data-act="nav"][data-id="oversikt"]','oversikt-igen');const vant=await pg.evaluate(()=>window.__d("gsNasta('gsSist')"))==='stad'?'stad':'uppgifter';await klick('#nav [data-act="nav"][data-id="uppgifter"]','attgora-turas');
 if(!['kort','o'].includes(await nxL())&&await pg.evaluate(()=>document.body.dataset.view)!==vant)fel('Att göra öppnade inte '+vant);
 if(await nxOn())await klick('[data-act="taskTab"][data-id="lista"]','attgora-uppgifter');else await klick('#nav [data-act="nav"][data-id="uppgifter"]','attgora-uppgifter');
 if(await pg.evaluate(()=>document.body.dataset.view)!=='uppgifter')fel('Att göra gick inte till Uppgifter');}
 await klick('[data-act="nav"][data-id="mat"]','mat');
 for(const t of ['vecka','inkop','recept','bank','efter'])await klick('[data-act="matTab"][data-id="'+t+'"]','mat-'+t);
 await klick('[data-act="matTab"][data-id="vecka"]','mat-vecka-igen');
 await klick('[data-act="nav"][data-id="oversikt"]','tillbaka');
 await klick('[data-act="nav"][data-id="vader"]','vader');
 await klick('[data-act="nav"][data-id="oversikt"]','tillbaka-vader');
 if(await pg.locator('[data-act="nav"][data-id="fod"]').count()){await klick('[data-act="nav"][data-id="fod"]','fodelsedagar');await klick('[data-act="nav"][data-id="oversikt"]','tillbaka-fodelsedagar')}
 if(await pg.evaluate(()=>localStorage.getItem('ht.wall')==='1'&&!!document.querySelector('#navx .nx-otop'))){await pg.locator('#navx .nx-otop').click();await h.idle(800);await klick('#navx .nx-og [data-act="settings"]','installningar')}else await klick('[data-act="settings"]','installningar');
};
