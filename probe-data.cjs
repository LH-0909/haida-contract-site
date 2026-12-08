const fs=require('fs'),path=require('path');const m=require('./manifest.json');
const find=re=>Object.keys(m).filter(u=>re.test(u));
console.log('--- cross tags ---');find(/apps\.game\.qq\.com\/cmc\/cross/).forEach(u=>console.log(u));
console.log('--- esports json ---');find(/val\.native\.game\.qq\.com\/esports/).forEach(u=>console.log(u));
console.log('--- banners ---');find(/resource\/banner/).forEach(u=>console.log(u));
const sg=Object.entries(m).find(([u])=>u.includes('VAL_SGameList_display.json'));
if(sg){const raw=fs.readFileSync(path.join('cache',sg[1].file),'utf8');console.log('--- sgamlist head ---');console.log(raw.slice(0,700));}
