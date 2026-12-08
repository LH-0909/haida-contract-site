const fs=require('fs'),path=require('path');
const root=__dirname;
const dataDir=path.join(root,'docs','data');
fs.mkdirSync(dataDir,{recursive:true});
const manifest=require('./manifest.json');
const UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',Referer:'https://val.qq.com/main.html'};
function cached(url){const e=Object.entries(manifest).find(([u])=>u===url);return e?fs.readFileSync(path.join(root,'cache',e[1].file)):null;}
async function grab(url,out){
  let buf=cached(url);
  if(!buf){
    const r=await fetch(url,{headers:UA});
    if(!r.ok){console.log('MISS',r.status,out);return false;}
    buf=Buffer.from(await r.arrayBuffer());
  }
  fs.writeFileSync(path.join(dataDir,out),buf);
  console.log('OK',out,buf.length+'B');
  return true;
}
(async()=>{
  const cross=(tag,type,start=0,limit=50)=>`https://apps.game.qq.com/cmc/cross?serviceId=329&source=val_gw&tagids=${tag}&typeids=${type}${type===1?'&chanid=6700':''}&start=${start}&limit=${limit}&withtop=yes`;
  for(const tag of ['125139','126981','125282','127020']) await grab(cross(tag,1),`news-${tag}.json`);
  await grab(cross('126766',2,0,4),'video.json');
  await grab('https://val.native.game.qq.com/esports/v1/data/VAL_SGameList_display.json','sgamlist.json');
  await grab('https://api.val.qq.com/go/agame/resource/banner?bannerid=aclos_website_banner','banner.json');
  const sg=JSON.parse(fs.readFileSync(path.join(dataDir,'sgamlist.json'),'utf8'));
  const ids=[...new Set((sg.msg||[]).map(x=>x.secondLevelGameId).filter(Boolean))];
  for(const id of ids) await grab(`https://val.native.game.qq.com/esports/v1/data/VAL_Match_${id}.json`,`match-${id}.json`);
  console.log('match ids',ids.join(','));
})();
