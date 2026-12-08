const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=__dirname; fs.mkdirSync(path.join(root,'cache'),{recursive:true});
const manifest={};const pending=new Set();
(async()=>{const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
const context=await browser.newContext({viewport:{width:1920,height:1080},ignoreHTTPSErrors:true});const page=await context.newPage();
page.on('response',res=>{const task=(async()=>{try{const url=res.url();if(!/^https?:/.test(url)||res.status()!==200)return;const body=await res.body();const key=crypto.createHash('sha256').update(url).digest('hex');fs.writeFileSync(path.join(root,'cache',key),body);manifest[url]={file:key,type:res.headers()['content-type']||'application/octet-stream'};}catch{}})();pending.add(task);task.finally(()=>pending.delete(task));});
page.on('pageerror',e=>console.log('PAGE',e.message));
await page.goto('https://val.qq.com/main.html',{waitUntil:'domcontentloaded',timeout:60000});await page.waitForTimeout(12000);await page.screenshot({path:path.join(root,'reference','original-top.png')});
fs.writeFileSync(path.join(root,'reference','rendered.html'),await page.content());
console.log('TITLE',await page.title());console.log('HEIGHT',await page.evaluate(()=>document.body.scrollHeight));
for(let y=800;y<6500;y+=750){await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(900);}
await page.screenshot({path:path.join(root,'reference','original-full.png'),fullPage:true});
await Promise.allSettled([...pending]);fs.writeFileSync(path.join(root,'manifest.json'),JSON.stringify(manifest,null,2));console.log('CAPTURED',Object.keys(manifest).length);await browser.close();})();
