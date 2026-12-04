// Knapptryck: klickljud och vibration (Henrik 29/11). Räknar ljud (AudioContext) och vibrationer per klick,
// provar brytarna i Inställningar → Enheten och iPhone-vägen (appens brytare blir <input switch>).
module.exports=async(pg,h)=>{
 await pg.addInitScript(()=>{window.__fb={ljud:0,vib:0,doc:0};const ios=sessionStorage.getItem('fbios');
  if(ios){Object.defineProperty(navigator,'userAgent',{get:()=>'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'});Object.defineProperty(Navigator.prototype,'vibrate',{value:undefined,configurable:true})}
  const AC=window.AudioContext||window.webkitAudioContext;for(const m of['createBufferSource','createOscillator']){const o=AC.prototype[m];AC.prototype[m]=function(){window.__fb.ljud++;return o.apply(this,arguments)}}
  if(navigator.vibrate){const v=Navigator.prototype.vibrate;Navigator.prototype.vibrate=function(ms){window.__fb.vib++;return v.call(this,ms)}}
  addEventListener('DOMContentLoaded',()=>{document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('head'))window.__fb.doc++});
   const o=HTMLElement.prototype.click;HTMLElement.prototype.click=function(){if(this.closest('head'))window.__fb.vib++;return o.call(this)}})});
 await pg.reload();await h.idle(1500);
 const las=()=>pg.evaluate(()=>{const r={...window.__fb};window.__fb.ljud=0;window.__fb.vib=0;return r});
 const fel=[];const vant=(n,r,ljud,vib)=>{const ok=(r.ljud>0)===ljud&&(r.vib>0)===vib;console.log((ok?'ok   ':'FEL  ')+n+' ljud '+r.ljud+' vib '+r.vib);if(!ok)fel.push(n)};
 const vagg=await pg.evaluate(()=>localStorage.getItem('ht.wall')==='1');
 const flik=async id=>{await pg.locator('#nav [data-act="nav"][data-id="'+id+'"]').click({force:true});await h.idle(400)};
 await las();await flik('kalender');vant('flik',await las(),true,!vagg);
 await pg.locator('[data-act="settings"]').first().click();await h.idle(500);await pg.locator('[data-k="pref-enhet"]>summary').click();await h.idle(400);await las();
 const kl=pg.locator('#overlay input[data-act="fbKlick"]');if(!await kl.count())throw new Error('Klickljud saknas i Enheten');
 if(!vagg&&!await pg.locator('#overlay input[data-act="fbVib"]').count())fel.push('Vibration saknas i Enheten');
 await kl.evaluate(x=>x.scrollIntoView({block:'center'}));await h.idle(300);await h.shot('knapptryck-installning');
 await kl.evaluate(x=>x.closest('label').scrollIntoView({block:'center'}));const lb=pg.locator('#overlay label.cell:has(input[data-act="fbKlick"])');await lb.click();await h.idle(300);vant('klickljud av (kvitto)',await las(),true,!vagg);
 if(await pg.evaluate(()=>localStorage.getItem('ht.klick'))!=='0')fel.push('ht.klick sparas inte');
 await lb.click();await h.idle(300);vant('klickljud på igen',await las(),true,!vagg);
 await pg.evaluate(()=>localStorage.setItem('ht.klick','0'));
 await pg.reload();await h.idle(1500);await las();await flik('uppgifter');vant('flik utan ljud',await las(),false,!vagg);
 if(!vagg){await pg.evaluate(()=>{localStorage.setItem('ht.vib','0');localStorage.removeItem('ht.klick')});await pg.reload();await h.idle(1500);await las();await flik('kalender');vant('flik utan vib',await las(),true,false);
  // iPhone-vägen: inget navigator.vibrate; appens brytare blir <input switch> (riktigt tryck ger haptik), av när Vibration är av
  const iph=async vibAv=>{await pg.evaluate(v=>{if(v)localStorage.setItem('ht.vib','0');else localStorage.removeItem('ht.vib');sessionStorage.setItem('fbios','1')},vibAv);await pg.reload();await h.idle(1500);
   await pg.locator('[data-act="settings"]').first().click();await h.idle(500);await pg.locator('[data-k="pref-enhet"]>summary').click();await h.idle(400);
   const r=await pg.evaluate(()=>({sw:document.querySelectorAll('#overlay input.switch[switch]').length,alla:document.querySelectorAll('#overlay input.switch').length,head:document.querySelectorAll('head input').length,v:typeof navigator.vibrate}));
   console.log('iPhone'+(vibAv?' vib av':'')+': vibrate '+r.v+', brytare med switch '+r.sw+'/'+r.alla+', dolda i head '+r.head);return r};
  // små knappar får en osynlig brytare; ett tryck på den ska fortfarande göra knappens sak
  await pg.evaluate(()=>{localStorage.removeItem('ht.vib');sessionStorage.setItem('fbios','1')});await pg.reload();await h.idle(1500);
  const hq=await pg.evaluate(()=>({n:document.querySelectorAll('label.hap').length,fel:document.querySelectorAll('form button[type=submit] label.hap,label label.hap,a label.hap,summary label.hap').length,inst:!!document.querySelector('[data-act="settings"]>label.hap'),nav:document.querySelectorAll('#nav label.hap').length,sw:!!document.querySelector('body>#hapsw[switch]')}));
  console.log('iPhone: menyraden '+hq.nav+', delad brytare '+hq.sw);if(!hq.nav||!hq.sw)fel.push('iPhone: menyraden/brytaren');
  console.log('iPhone: osynliga brytare '+hq.n+', på fel ställe '+hq.fel+', på inställningsknappen '+hq.inst);if(!hq.n||hq.fel||!hq.inst)fel.push('iPhone: osynliga brytare');
  const tr=await pg.evaluate(()=>{const b=document.querySelector('[data-act="settings"]'),r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).className});
  await las();await pg.locator('[data-act="settings"]').first().click();await h.idle(600);const ok=await pg.locator('form[data-form="settings"]').count();const ls=await las();
  console.log('iPhone: tryck träffar '+tr+', inställningar öppnas '+!!ok+', ljud '+ls.ljud);if(!/hap/.test(tr)||!ok||!ls.ljud)fel.push('iPhone: knapp med brytare');
  await pg.keyboard.press('Escape');
  let r=await iph(false);if(!r.sw||r.sw!==r.alla||r.head)fel.push('iPhone: brytarna saknar switch');
  await pg.locator('#overlay input[data-act="fbKlick"]').click();await h.idle(400);const kv=await pg.evaluate(()=>[localStorage.getItem('ht.klick'),document.querySelector('#overlay input[data-act="fbKlick"]').checked]);
  console.log('iPhone: Klickljud-brytaren (väntar ett ögonblick) → '+JSON.stringify(kv));if(kv[0]!=='0'||kv[1])fel.push('iPhone: brytaren växlar inte');await pg.evaluate(()=>localStorage.removeItem('ht.klick'));
  r=await iph(true);if(r.sw)fel.push('iPhone: switch trots Vibration av');if(await pg.locator('label.hap').count())fel.push('iPhone: osynliga brytare trots Vibration av');
  await pg.evaluate(()=>localStorage.removeItem('ht.vib'));
  await pg.evaluate(()=>sessionStorage.removeItem('fbios'))}
 if(fel.length)throw new Error('Knapptryck: '+fel.join(' | '));console.log('PASS knapptryck');
};
