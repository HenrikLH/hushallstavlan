// Statusfältet på iPhone: remsan .sat-kant ska ha samma toning som sidan (ingen hård kant). Simulerar --sat 59px.
// LS='{"ui":"5","ovny":"h"}' THEME=dark node verktyg/emu/run.js verktyg/emu/statusfalt.js
const assert=require('node:assert/strict');
module.exports=async(pg,h)=>{
 await pg.addStyleTag({content:':root{--sat:59px!important}.sat-kant{outline:0}'});await h.idle(400);
 const c=await pg.evaluate(()=>{const k=document.querySelector('.sat-kant'),cs=getComputedStyle(k);return [cs.backgroundImage.slice(0,40),cs.backgroundColor,getComputedStyle(document.body,'::before').backgroundImage.slice(0,40)]});
 console.log(c);assert.ok(/linear-gradient/.test(c[0]),'Remsan har toning');
 await h.shot('statusfalt');
};
