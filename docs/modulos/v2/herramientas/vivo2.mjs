// uso: node vivo2.mjs <páginas,coma> <palabra> <páginas sin conexión,coma>. Las mismas comprobaciones que vivo.mjs, en tres partes simultáneas.
import { createRequire } from 'node:module'; const { chromium } = createRequire(process.cwd()+'/')('@playwright/test');
const B='https://jrobilara.github.io/campus-personal/', [,,PAG,PAL,SIN]=process.argv; const b=await chromium.launch(); const err=[]; let mal=0;
const h1=(p)=>p.locator('h1').first().innerText({timeout:8000}).catch(()=>'?');
const nueva=async(c)=>{const p=await c.newPage();p.on('console',m=>m.type()==='error'&&err.push(m.text().slice(0,150)));p.on('pageerror',e=>err.push(String(e).slice(0,150)));return p};
const ctx=(o={})=>b.newContext({viewport:{width:390,height:844},...o});
const ver=(donde,r,u,t)=>{const ok=r?.status()===200&&t!=='?';if(!ok)mal++;console.log(ok?'ok':'MAL',donde,r?.status(),u||'/',t)};
async function paginas(){const c=await ctx({serviceWorkers:'block'}),cola=['','proyectos/','desafio/','materias/','progreso/',...PAG.split(',')];
  await Promise.all([0,1,2].map(async()=>{const p=await nueva(c);let u;while((u=cola.shift())!==undefined){const r=await p.goto(B+u,{waitUntil:'load'});ver('página',r,u,await h1(p))}}))}
async function buscar(){const p=await nueva(await ctx({serviceWorkers:'block'}));await p.goto(B+'buscar/');await p.getByRole('searchbox').fill(PAL);await p.getByTestId('resultados').waitFor({timeout:20000});console.log('buscar',PAL,await p.getByTestId('buscador-cantidad').innerText());
  await p.getByRole('searchbox').fill('kwxjkvbnm');await p.getByRole('heading',{name:/No encontré nada/}).waitFor({timeout:15000});console.log('palabra inventada: ok')}
async function sinConexion(){const c=await ctx(),p=await nueva(c),t=Date.now();await p.goto(B);await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>1));console.log('sw listo s',Math.round((Date.now()-t)/1000));
  const k=await p.evaluate(async()=>{let n=0,by=0;for(const x of await caches.keys()){const h=await caches.open(x);for(const r of await h.keys()){n++;by+=(await (await h.match(r)).arrayBuffer()).byteLength}}return [n,(by/1048576).toFixed(1)]});console.log('guardado',k);
  await c.setOffline(true);for(const u of ['','desafio/','repaso/',...SIN.split(',')]){const r=await p.goto(B+u).catch(()=>null);ver('sin conexión',r,u,await h1(p))}}
const r=await Promise.allSettled([paginas(),buscar(),sinConexion()]);for(const x of r)if(x.status==='rejected'){mal++;console.log('MAL',String(x.reason).slice(0,300))}
console.log('errores',[...new Set(err)],'mal',mal);await b.close();process.exit(mal||err.length?1:0);
