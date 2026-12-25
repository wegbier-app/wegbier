#!/usr/bin/env node
/* Lists the English texts of the app that have no translation yet, and translations nobody uses any more.
     node tools/i18n.js            summary per language and city
     node tools/i18n.js pt koe     the missing texts of one file (city "ui" = the app's own words)
     node tools/i18n.js --all ui   every English text of one file, as JSON
   The keys are the English texts in index.html; the translations live in i18n/<lang>.js and i18n/<lang>-<city>.js. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..'),h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const LANGS=['pt','de'];
const from=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('not found in index.html: '+a);return h.slice(i,j)};
const line=a=>h.split('\n').filter(l=>l.startsWith(a)).join('\n');

/* the data part of the page, run once per city */
function city(id){
  const x={location:{search:'?city='+id},localStorage:{getItem(){},setItem(){}},WB:{lang:'en'},tr:s=>s};
  vm.createContext(x);
  vm.runInContext(from('var CITIES={','var css=function')+from('var SUM={','function tagsOf')+line('if(CD){TEMP_CLOSED')+'\n'+line('var TRAD_SUM')+'\n'+line('var SIGHTS_')+'\n'+line('var SIGHT_DATA'),x);
  return x;
}
const CITY_IDS=Object.keys(city('bcn').CITIES);
function cityTexts(id){
  const x=city(id),out=new Set(),add=s=>{if(s)out.add(s)};
  x.VENUES.forEach(v=>{
    add(x.SUM[v.n]||v.note);[x.BEERTXT,x.GOODTXT,x.FOODTXT].forEach(o=>add(o[v.n]));if(!x.FOOD[v.n])add(x.ALSOTXT[v.n]);
    add(v.lab);if(x.TEMP_CLOSED[v.n])add(v.status);(x.PHOTOS[v.n]||[]).forEach(p=>add(p.c));
    const m=(v.fx||'').match(/(Busiest|Busy on)\s+([^.]*)/i);if(m)add('Busiest '+m[2].replace(/^on /,''));
    if(/^their /.test(x.HOUSE[v.n]||''))add(x.HOUSE[v.n]);
  });
  const t=x.CD&&x.CD.trad;
  if(t){add(t.card.title);t.card.text.forEach(add);add(t.intro);t.list.forEach(p=>{add(x.TRAD_SUM[p.name]||p.note);add(p.note);add(p.lab);((x.CD.photos||{})[p.name]||[]).forEach(q=>add(q.c))})}
  x.SIGHT_DATA.forEach(s=>{add(s[0]);add(s[4])});
  return[...out];
}
function uiTexts(){
  const out=new Set(),x=city('bcn');
  /* tr('…') and pl(n,'…','…') in the script; comparisons and glued-together keys are skipped */
  const re=/\b(tr|pl|li|top)\(/g;let m;const js=h.slice(h.lastIndexOf('/* ---------- cities'));
  while(m=re.exec(js)){
    let i=re.lastIndex,depth=0,args=[[]],s='';const max={tr:1,pl:3,li:1,top:1}[m[1]];
    for(;i<js.length;i++){const c=js[i];
      if(c==="'"){let j=i+1,t='';while(js[j]!=="'"){if(js[j]==='\\'){t+=js[j+1]==='n'?'\n':js[j+1];j+=2}else t+=js[j++]}
        const before=js.slice(0,i).trimEnd(),after=js.slice(j+1,j+3);
        if(depth===0&&!/(===|\+)$/.test(before)&&after[0]!=='+')args[args.length-1].push(t);i=j;continue}
      if(c==='('||c==='{'||c==='[')depth++;else if(c===')'||c==='}'||c===']'){if(depth===0)break;depth--}
      else if(c===','&&depth===0){if(args.length>=max)break;args.push([])}
    }
    args.flat().forEach(t=>out.add(t));
  }
  const ANY=js.match(/var ANY='([^']*)',FOUR='([^']*)'/);out.add(ANY[1]);out.add(ANY[2]);
  /* texts written in the page */
  const body=h.slice(h.indexOf('<body'),h.indexOf('<script>WB.page')).replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style)[\s\S]*?<\/\1>/g,'');
  body.split(/<[^>]*>/).forEach(t=>{t=t.replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();if(/[a-z]{2}/i.test(t))out.add(t)});
  for(const a of body.matchAll(/\b(?:placeholder|aria-label|alt)="([^"]+)"/g))out.add(a[1]);
  /* built from parts */
  vm.runInContext(line('var MONTHS=')+'\n'+line('var DAYS='),x);
  x.DAYS.concat(x.MONTHS,'Daily').forEach(t=>out.add(t));
  x.TAGRULES.forEach(t=>out.add(t[0]));
  Object.values(x.CITIES).forEach(c=>out.add(c.name));
  Object.values(x.AWARDS).flat().forEach(w=>{out.add(w.m);if(w.style)out.add(w.style);out.add(w.comp)});
  ['Local breweries','Local brewery','Classics','Classic'].forEach(t=>out.add(t));
  const L=['slightly left','left','sharp left','slightly right','right','sharp right'];
  L.forEach(d=>{out.add('Turn '+d);out.add('Turn '+d+' onto {s}');out.add('Carry on '+d);out.add('Carry on '+d+' along {s}')});
  ['left','right','straight','sharp left','sharp right'].forEach(d=>{out.add('Keep '+d);out.add('Keep '+d+' onto {s}')});
  out.add('Carry on');out.add('Carry on along {s}');out.add('Carry on straight along {s}');
  return[...out].filter(t=>t&&!SAME.has(t));
}
/* names and words that stay as they are in every language */
const SAME=new Set(['wegbier','wegbier.','.','WEG·BIER','Weg','Bier','github.com/wegbier-app/wegbier','ORIGIN_','foot','bike','EN','Barcelona','Düsseldorf','Duisburg','Porto Alegre','São Paulo','Campinas','Buenos Aires','Dublin']);
const dict=f=>{const d={},p=path.join(ROOT,'i18n',f+'.js');if(fs.existsSync(p))vm.runInNewContext(fs.readFileSync(p,'utf8'),{WB:{add:o=>Object.assign(d,o)}});return d};
const texts=c=>c==='ui'?uiTexts():cityTexts(c),file=(l,c)=>c==='ui'?l:l+'-'+c;
module.exports={texts,dict,file,CITY_IDS,LANGS};
if(require.main===module){
  const[a,b]=process.argv.slice(2);
  if(a==='--all')console.log(JSON.stringify(texts(b||'ui'),null,1));
  else if(a){const d=dict(file(a,b));console.log(JSON.stringify(texts(b).filter(t=>!(t in d)),null,1))}
  else{let bad=0;for(const l of LANGS)for(const c of['ui'].concat(CITY_IDS)){const t=texts(c),d=dict(file(l,c)),miss=t.filter(k=>!(k in d)).length,old=Object.keys(d).filter(k=>!t.includes(k)).length;
      const ph=Object.keys(d).filter(k=>JSON.stringify((k.match(/\{\w+\}/g)||[]).sort())!==JSON.stringify((d[k].match(/\{\w+\}/g)||[]).sort()));
      bad+=miss+ph.length;console.log((l+' '+c).padEnd(8),String(t.length).padStart(4)+' texts',String(miss).padStart(4)+' missing',String(old).padStart(4)+' unused',ph.length?'  PLACEHOLDERS DIFFER: '+ph.join(' | '):'')}
    process.exitCode=bad?1:0}
}
