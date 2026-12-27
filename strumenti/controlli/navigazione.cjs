const {chromium,devices}=require('playwright');const S=(process.env.USCITA||require('os').tmpdir());const U='http://localhost:4173/';
(async()=>{const b=await chromium.launch();
const nuovo=async o=>{const c=await b.newContext(o);const p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log('CON',m.text()));return [c,p]};
const largo=async(p,n)=>console.log(n,'overflow-x',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
const mappa=async(o,n)=>{const [c,p]=await nuovo(o);await p.goto(U);await p.waitForTimeout(500);const ids=new Set(await p.locator('.mappa a.segno').evaluateAll(a=>a.map(x=>x.getAttribute('href'))));const g=p.locator('.gruppo');const k=await g.count();for(let i=0;i<k;i++){const att=+await g.nth(i).locator('text').innerHTML();await g.nth(i).click();await p.waitForFunction(n=>document.querySelectorAll('.vicini a').length===n,att,{timeout:5000});for(const h of await p.locator('.vicini a').evaluateAll(a=>a.map(x=>x.getAttribute('href'))))ids.add(h)}
await p.locator('.mappa').screenshot({path:S+'/'+n+'.png'});await largo(p,n);await p.getByRole('button',{name:'Avvicina la mappa'}).click();await p.waitForTimeout(200);await p.locator('.mappa').screenshot({path:S+'/'+n+'z.png'});
const tot=await p.locator('.elenco li').count();console.log(n,'raggiungibili dalla mappa',ids.size,'su',tot,'gruppi',k,'elenco chiuso',await p.locator('.vicini').count()===0);if(ids.size!==tot)throw new Error('eventi irraggiungibili dalla mappa')};
const desktop=async()=>{const [c,p]=await nuovo({viewport:{width:1440,height:900}});await p.goto(U);await p.waitForTimeout(600);await p.screenshot({path:S+'/d1.png'});
const n=()=>p.locator('.elenco li').count();const r={tutti:await n()};
await p.getByLabel('Epidemie').check();r.epidemie=await n();await p.getByRole('button',{name:'Azzera filtri'}).click();
await p.getByRole('button',{name:'1800 – 1945'}).click();r.p1800=await n();await p.waitForTimeout(200);await p.screenshot({path:S+'/d2.png'});
const bx=await p.locator('.pista').boundingBox();await p.mouse.move(bx.x+100,bx.y+bx.height-8);await p.mouse.down();await p.mouse.move(bx.x+500,bx.y+bx.height-8,{steps:8});await p.mouse.up();
r.dopoTrascina=await p.locator('.tempo-testa b').innerText();r.hash=await p.evaluate(()=>location.hash);
await p.getByRole('button',{name:'Tutto'}).click();
await p.getByRole('button',{name:'Ingrandisci la mappa'}).click();r.trasf=await p.locator('.mappa svg>g').getAttribute('transform');
await p.locator('.mappa a.segno').first().click();r.mappaClic=await p.locator('h1').innerText();
await p.getByRole('button',{name:'Approfondita',exact:true}).click();await p.screenshot({path:S+'/d3.png',fullPage:true});
await p.locator('.voci .note button').first().click();r.fuoco=await p.evaluate(()=>document.activeElement.id);
await p.getByRole('link',{name:/Tutti gli eventi/}).click();
await p.locator('.barra',{hasText:'Haiti'}).or(p.locator('.barra',{hasText:'haitiana'})).click();r.barra=await p.locator('h1').innerText();await p.getByRole('button',{name:'Approfondita',exact:true}).click();await p.evaluate(()=>scrollTo(0,420));await p.screenshot({path:S+'/d4.png'});
await p.goto(U+'#metodo');await p.waitForTimeout(200);await p.screenshot({path:S+'/d5.png',fullPage:true});console.log(JSON.stringify(r));
};
const offline=async()=>{const [c,p]=await nuovo({viewport:{width:1440,height:900}});await p.goto(U);await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(()=>1),new Promise((_,r)=>setTimeout(()=>r(new Error('service worker assente')),8000))]));await p.waitForTimeout(1500);await c.setOffline(true);await p.goto(U+'#evento-adua');await p.reload();console.log('offline:',await p.locator('h1').innerText())};
const mobile=async()=>{const [c,p]=await nuovo({...devices['iPhone 13'],defaultBrowserType:undefined,colorScheme:'dark'});await p.goto(U);await p.waitForTimeout(600);await largo(p,'m-home');await p.screenshot({path:S+'/m1.png',fullPage:true});await p.goto(U+'#metodo');await p.waitForTimeout(200);await largo(p,'m-metodo');await p.goto(U+'#evento-gaza');await p.waitForTimeout(300);await largo(p,'m-scheda');await p.screenshot({path:S+'/m2.png',fullPage:true})};
const tablet=async()=>{const [c,p]=await nuovo({viewport:{width:820,height:1180}});await p.goto(U);await p.waitForTimeout(500);await largo(p,'t');await p.screenshot({path:S+'/t1.png'})};
await Promise.all([desktop(),mappa({viewport:{width:1440,height:900}},'md'),mappa({...devices['iPhone 13'],defaultBrowserType:undefined},'mm'),offline()]);await Promise.all([mobile(),tablet()]);await b.close()})().catch(e=>{console.log(e);process.exit(1)})
