// Mockup för förslagen (körs i sidan). ALT a|b|c, med 'o' sist = öppet läge.
module.exports=(ALT)=>{
 const o=ALT.endsWith('o'),V=ALT[0],D=document,R=D.documentElement;
 const sv=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
 const MOLN=sv('<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5"/><path d="M12 20v-7"/><path d="m9 15.5 3-3 3 3"/>');
 const KLOCKA=sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>');
 if(!D.getElementById('pa-css')){const st=D.createElement('style');st.id='pa-css';st.textContent=`
 html.pa-a .me-av::after,html.pa-c .me-av::after,html.pa-a .nt-r button.sen:after,html.pa-c .nt-r button.sen:after{display:none!important}
 html.pa-b .me-av::after{display:none!important}
 .ot-me{display:flex;align-items:center;gap:8px}
 .pa-pill{white-space:nowrap;display:flex;align-items:center;gap:6px;height:36px;padding:0 12px 0 10px;border-radius:999px;border:1px solid var(--ot-kb);background:var(--ot-glas);color:var(--ot-ink);font:inherit;font-size:14px;font-weight:600;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}
 .pa-pill svg{width:18px;height:18px;color:var(--ot-ora)}
 .pa-sen{display:inline-flex;align-items:center;gap:3px;margin-left:2px;color:var(--ot-ora);font-weight:600;font-size:14px;white-space:nowrap}.pa-sen svg{width:15px;height:15px;color:var(--ot-ora)!important}
 .pa-bdg{position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;background:#fff;color:#1d2a24;display:grid;place-items:center;box-shadow:0 0 0 2px #1b2420}.pa-bdg svg{width:15px;height:15px}
 .me-av{position:relative;overflow:visible}
 .pa-ban{display:flex;align-items:center;gap:12px;margin:4px 16px 10px;padding:12px 14px;border-radius:20px;border:1px solid var(--ot-kb);background:var(--ot-glas);color:var(--ot-ink);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);font:inherit;text-align:left;width:calc(100% - 32px)}
 .pa-ban .pa-i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--ot-ora) 22%,transparent);color:var(--ot-ora);flex:none}.pa-ban .pa-i svg{width:19px;height:19px}
 .pa-ban b{display:block;font-size:15px;line-height:20px}.pa-ban small{display:block;font-size:13px;line-height:18px;color:var(--ot-i2)}.pa-ban>svg{width:16px;height:16px;margin-left:auto;color:var(--ot-i2);flex:none}
 .pa-dim{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:90}
 .pa-sh{position:fixed;left:0;right:0;bottom:0;z-index:91;padding:10px 20px 34px;border-radius:28px 28px 0 0;background:#1f2a25;color:#eef3ef;font-size:15px}
 html[data-theme="light"] .pa-sh{background:#fff;color:#1b2420}
 .pa-sh .gr{width:40px;height:5px;border-radius:3px;background:rgba(255,255,255,.25);margin:0 auto 14px}
 .pa-sh h3{margin:0 0 4px;font-size:20px;line-height:26px}.pa-sh p{margin:0 0 12px;color:#9fb0a6;font-size:14px;line-height:19px}
 .pa-sh .band{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#9fb0a6;padding:12px 0 4px;font-weight:600}
 .pa-sh .rw{display:flex;align-items:center;gap:12px;min-height:52px;border-bottom:1px solid rgba(255,255,255,.08)}.pa-sh .rw:last-of-type{border-bottom:0}
 .pa-sh .rw .ic{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);flex:none}.pa-sh .rw .ic svg{width:17px;height:17px}
 .pa-sh .rw b{display:block;font-weight:600}.pa-sh .rw small{display:block;color:#9fb0a6;font-size:13px}.pa-sh .rw small.o{color:var(--ot-ora,#F26B3A)}
 .pa-sh .rw .k{margin-left:auto;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.1);font-weight:600;font-size:14px}
 .pa-sh .knapp{margin-top:14px;height:50px;border-radius:999px;background:#8DC08F;color:#14201A;display:grid;place-items:center;font-weight:700}
 `;D.head.appendChild(st)}
 R.classList.add('pa-'+V);
 const me=D.querySelector('.ot-me'),av=D.querySelector('.me-av');
 const chips=[...D.querySelectorAll('.nt-r button')];
 if(V==='a'){ // klartext
  if(!D.querySelector('.pa-pill'))me.insertAdjacentHTML('afterbegin','<button class="pa-pill">'+MOLN+'2 inte sparade</button>');
  chips.filter(b=>b.classList.contains('sen')).forEach(b=>{if(!b.querySelector('.pa-sen'))b.querySelector('b').insertAdjacentHTML('afterend','<span class="pa-sen">· 1 sen</span>')});
 }
 if(V==='b'){ // egen symbol på H, pricken på brickan blir klocka
  if(!av.querySelector('.pa-bdg'))av.insertAdjacentHTML('beforeend','<i class="pa-bdg">'+MOLN+'</i>');
  D.querySelectorAll('.nt-r button.sen').forEach(b=>{b.classList.remove('sen');if(!b.querySelector('.pa-sen'))b.querySelector('b').insertAdjacentHTML('afterend','<span class="pa-sen">'+KLOCKA+'</span>')});
 }
 if(V==='c'){ // en rad: Att titta på
  if(!D.querySelector('.pa-ban'))D.querySelector('.nt').insertAdjacentHTML('afterend','<button class="pa-ban"><span class="pa-i">'+KLOCKA+'</span><span><b>2 saker är sena · 2 inte sparade</b><small>Ringa vårdcentralen, Torka bänkar</small></span>'+sv('<path d="m9 6 6 6-6 6"/>')+'</button>');
 }
 if(o){const ARR=sv('<path d="m9 6 6 6-6 6"/>'),TICK=sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),LIST=sv('<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.5 1.5L7.5 5"/><path d="m3.5 12 1.5 1.5 2.5-2.5"/><path d="m3.5 18 1.5 1.5 2.5-2.5"/>'),SP=sv('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>');
  let body;
  if(V==='c')body='<h3>Att titta på</h3><p>Allt som väntar på er, samlat. Tryck på en rad för att gå dit.</p>'+
   '<div class="band">Sent</div><div class="rw"><span class="ic">'+LIST+'</span><span><b>Ringa vårdcentralen</b><small class="o">Skulle gjorts tis 8 dec</small></span><span class="k">Klar</span></div><div class="rw"><span class="ic">'+SP+'</span><span><b>Torka bänkar</b><small class="o">9 dagar sedan, var 2:a dag</small></span><span class="k">Klar</span></div>'+
   '<div class="band">Inte sparat än</div><div class="rw"><span class="ic">'+TICK+'</span><span><b>Bockade av Diska</b><small>14.12 · skickas när nätet svarar</small></span></div><div class="rw"><span class="ic">'+LIST+'</span><span><b>Ny uppgift: Köpa julklappspapper</b><small>14.13</small></span></div><div class="knapp">Försök skicka nu</div>';
  else body='<h3>2 ändringar är inte sparade än</h3><p>De ligger kvar i telefonen och skickas av sig själv när kalkylarket svarar. Inget försvinner.</p>'+
   '<div class="rw"><span class="ic">'+TICK+'</span><span><b>Bockade av Diska</b><small>Städ · 14.12</small></span></div><div class="rw"><span class="ic">'+LIST+'</span><span><b>Ny uppgift: Köpa julklappspapper</b><small>Att göra · 14.13</small></span></div><div class="knapp">Försök skicka nu</div>';
  D.body.insertAdjacentHTML('beforeend','<div class="pa-dim"></div><div class="pa-sh"><div class="gr"></div>'+body+'</div>')}
};
