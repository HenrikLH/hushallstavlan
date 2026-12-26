// Skydda väggskärmen (skVila): menyn tonas bort och sidan flyttar sig efter två minuter utan beröring på Översikt; första trycket i menyn väcker bara.
// Kör: LS='{"wall":"1","me":"","vaggmeny":"vanster"}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/inbranning.js
module.exports=async(pg,h)=>{const fel=m=>{console.log('SCENARIO FAIL '+m);process.exitCode=1};
 await pg.click('#nav [data-act="nav"][data-id="oversikt"]');await h.idle(1200);await h.shot('inbr-vaken');
 await pg.evaluate(()=>window.__d('(A.touch=Date.now()-200000,skVila())'));await h.idle(1200);
 const r=await pg.evaluate(()=>({v:document.documentElement.classList.contains('skvila'),op:getComputedStyle(document.querySelector('#nav [data-id="mat"]')).opacity,tr:getComputedStyle(document.querySelector('main')).translate}));
 console.log('vila',JSON.stringify(r));if(!r.v)fel('vilan startade inte');await h.shot('inbr-vila');
 // första trycket på menyn väcker bara, öppnar inte Mat
 await pg.mouse.click(52,300);await h.idle(900);const v=await pg.evaluate(()=>[document.body.dataset.view,document.documentElement.classList.contains('skvila')]);
 console.log('efter tryck',v);if(v[0]!=='oversikt'||v[1])fel('första trycket skulle bara väcka');
 await pg.click('#nav [data-act="nav"][data-id="mat"]');await h.idle(700);if(await pg.evaluate(()=>document.body.dataset.view)!=='mat')fel('andra trycket öppnade inte Mat');
 // skärmtvätten
 await pg.evaluate(()=>window.__d('skTvatt()'));await h.idle(500);if(!await pg.locator('#sktv').count())fel('skärmtvätten syns inte');await h.shot('inbr-tvatt');
 await pg.mouse.click(600,400);await h.idle(500);if(await pg.locator('#sktv').count())fel('skärmtvätten gick inte att avbryta');
};
