const fs=require('fs'),path=require('path'),sharp=require('sharp');
const jobs=[
  {dir:'assets/heroes',maxW:760,q:80},
  {dir:'assets/weapons',maxW:1100,q:82},
  {dir:'assets/maps',maxW:900,q:78},
  {dir:'assets/logo',maxW:640,q:88}
];
(async()=>{
  let before=0,after=0;
  for(const j of jobs){
    for(const f of fs.readdirSync(j.dir)){
      if(!/\.(png|jpe?g)$/i.test(f))continue;
      const src=path.join(j.dir,f), out=src.replace(/\.(png|jpe?g)$/i,'.webp');
      const s0=fs.statSync(src).size;
      await sharp(src).resize({width:j.maxW,withoutEnlargement:true}).webp({quality:j.q,effort:5}).toFile(out);
      const s1=fs.statSync(out).size;
      before+=s0;after+=s1;
      console.log(path.basename(f).slice(0,22).padEnd(24), (s0/1024|0)+'KB ->', (s1/1024|0)+'KB');
    }
  }
  console.log(`TOTAL ${(before/1048576).toFixed(1)}MB -> ${(after/1048576).toFixed(1)}MB (${(100-after/before*100).toFixed(0)}% saved)`);
})();
