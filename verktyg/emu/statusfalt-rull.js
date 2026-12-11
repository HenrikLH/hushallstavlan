module.exports=async(pg,h)=>{await pg.addStyleTag({content:':root{--sat:59px!important}'});await pg.evaluate(()=>window.scrollTo(0,0));
 await pg.evaluate(()=>{const m=document.querySelector('main')||document.body;});await pg.mouse.wheel(0,330);await h.idle(600);await h.shot('statusfalt2')};
