// node hacer.cjs datos.json salida.png
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [,,j,s]=process.argv,d=JSON.parse(fs.readFileSync(j,'utf8'));
if(d.antes.length!==d.despues.length||d.antes.length>5)throw Error('Mismo número de pasos en los dos lados, máximo 5');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:540,height:400},deviceScaleFactor:2});
await p.goto('file://'+path.join(__dirname,'diagrama.html'));await p.evaluate(x=>pintar(x),d);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:s,fullPage:true});await b.close()})();
