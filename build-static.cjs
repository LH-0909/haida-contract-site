const fs=require('fs'),path=require('path');
const root=__dirname,out=path.join(root,'docs');
function copyDir(src,dst,skip){
  fs.mkdirSync(dst,{recursive:true});
  for(const e of fs.readdirSync(src,{withFileTypes:true})){
    const s=path.join(src,e.name),d=path.join(dst,e.name);
    if(e.isDirectory())copyDir(s,d,skip);else if(!(skip&&skip.test(e.name)))fs.copyFileSync(s,d);
  }
}
fs.rmSync(path.join(out,'assets'),{recursive:true,force:true});
['css','js'].forEach(d=>copyDir(path.join(root,d),path.join(out,d)));
copyDir(path.join(root,'assets'),path.join(out,'assets'),/\.(png|jpe?g)$/i);
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!html.includes('static-data.js')){
  html=html.replace('<script src="./js/top.js"></script>','<script src="./js/top.js"></script>\n  <script src="./js/static-data.js"></script>');
}
fs.writeFileSync(path.join(out,'index.html'),html);
fs.writeFileSync(path.join(out,'.nojekyll'),'');
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><meta charset="utf-8"><title>404</title><script>location.replace("./index.html")</script>');
let n=0,bytes=0;
(function walk(p){for(const e of fs.readdirSync(p,{withFileTypes:true})){const f=path.join(p,e.name);if(e.isDirectory())walk(f);else{n++;bytes+=fs.statSync(f).size}}})(out);
console.log('docs built:',n,'files',(bytes/1048576).toFixed(1)+'MB','| static-data injected:',html.includes('static-data.js'));
