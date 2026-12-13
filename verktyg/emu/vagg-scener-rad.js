// Väggens Enheter-ruta (Henrik 13/12): tre scener i bredd, raden går att dra utan att tavlan ritar tillbaka den,
// och rutornas text klipps inte (Ubuntu-typsnittet som väggdatorn har). FONT=Ubuntu för att likna väggen.
// LS='{"wall":"1","me":"Henrik","vaggmeny":"o","ovny":"h","haDemo":"1"}' VP=1368x912 NOW=2026-12-13T09:08 node verktyg/emu/run.js verktyg/emu/vagg-scener-rad.js
module.exports=async(pg,h)=>{const r=s=>pg.evaluate(s=>window.__d(s),s);
 if(process.env.FONT)await pg.addStyleTag({content:'html,body,body *{font-family:"'+process.env.FONT+'",sans-serif!important}'});
 await r(`(()=>{const D=haData();D.scener=(D.scener||[]).concat([{id:'scene.middag',n:'Middag'}]);D.lampor.filter(x=>x.rum==='Vardagsrum').forEach(x=>x.on=true);S.view='oversikt';render();return 1})()`);await h.idle(1500);
 const m=await pg.evaluate(()=>{const sc=document.querySelector('.ot-hus .ot-sc');const ch=[...sc.children].map(e=>e.offsetWidth);
  const klipp=[...document.querySelectorAll('.ot-hus .ot-r6b>b,.ot-hus .ot-r6b>small')].filter(e=>e.offsetParent).map(e=>{const b=e.closest('.ot-r6b').getBoundingClientRect(),x=e.getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents(e);const t=rg.getBoundingClientRect();
   return{t:e.textContent,ellips:e.scrollWidth>e.clientWidth+.5,ut:Math.round(Math.max(0,t.bottom-b.bottom+1,x.bottom-b.bottom)),fs:getComputedStyle(e).fontSize,lh:getComputedStyle(e).lineHeight}});
  return{fit:document.querySelector('.ot-r6').className,syns:sc.clientWidth,ch,klipp}});
 console.log(JSON.stringify(m));await h.shot('scener-rad-start');
 if(m.ch.slice(0,3).some(w=>w*3+16>m.syns+2))throw new Error('tre scener får inte plats');if(m.klipp.some(k=>k.ut))throw new Error('text utanför rutan');
 // dra i raden och låt tavlan rita om (som när Home Assistant skickar nytt läge)
 await r(`(()=>{const sc=document.querySelector('.ot-hus .ot-sc');sc.scrollLeft=sc.scrollWidth;sc.dispatchEvent(new Event('scroll'));return 1})()`);await h.idle(300);
 const fore=await r(`document.querySelector('.ot-hus .ot-sc').scrollLeft`);
 await r(`(render(),1)`);await h.idle(600);await r(`(doRender(),1)`);await h.idle(400);
 const efter=await r(`document.querySelector('.ot-hus .ot-sc').scrollLeft`);console.log('scroll fore',fore,'efter',efter);
 if(!(fore>0&&Math.abs(efter-fore)<2))throw new Error('scenraden hoppade tillbaka');
 // medan fingret ligger på raden ritas tavlan inte om; efteråt ritas den om
 const spar=await r(`(()=>{const sc=document.querySelector('.ot-hus .ot-sc');window.__sc=sc;sc.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));doRender();return document.querySelector('.ot-hus .ot-sc')===sc&&pendingRender})()`);
 await r(`(window.dispatchEvent(new MouseEvent('mouseup')),1)`);await h.idle(1600);
 const ny=await r(`document.querySelector('.ot-hus .ot-sc')!==window.__sc&&!pendingRender`);console.log('spärr',spar,'ritad efteråt',ny);
 if(!spar||!ny)throw new Error('omritningen spärras inte under dragningen');
 await h.shot('scener-rad');
};
