// Cuts white-background product photos into transparent cup + separate ingredient props.
// node tools/cutout.mjs <folder with official photos>
import sharp from 'sharp'; import fs from 'fs';
const [src]=process.argv.slice(2), out='src/img';
const jobs={ 'froyo-plain':'plain_2898c271-405f-4bb2-ad4b-01c158c0d17b.png','froyo-honey':'Honey.png','froyo-chocolate':'16_f47f2e37-26c2-46b8-91f0-624d0f922dd3.png','froyo-biscuit':'greek_biscuit_fffaf291-b573-49bc-ac39-f4bb6bab8d1c.png','classic-plain':'plain.png','classic-hazelnut':'Hazelnut.png','classic-honey':'Greek_Honey.png','breeze':'52.png','matcha':'53.png','chino':'54.png','aceso':'29.png','salad':'28.png','proteini':'27.png','energia':'energia.png','froyo-tart':'Plain-Tart.png','classic-tart':'Plain-Tart2.png','smoothie':'smoothie_80fe194f-8b8e-4fdb-9c1c-900f9723c617.png'};
await Promise.all(Object.entries(jobs).map(async([name,f])=>{
  const {data:d,info:{width:w,height:h}}=await sharp(`${src}/${f}`).resize(1080,1156,{fit:'inside',withoutEnlargement:true}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const n=w*h, had=d[3]<10;
  if(!had){ const bg=new Uint8Array(n), st=[]; const ok=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2];return Math.min(r,g,b)>=251};
    const push=i=>{if(!bg[i]&&ok(i)){bg[i]=1;st.push(i)}};
    for(let x=0;x<w;x++){push(x);push((h-1)*w+x)} for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
    while(st.length){const i=st.pop(),x=i%w; if(x)push(i-1); if(x<w-1)push(i+1); if(i>=w)push(i-w); if(i<n-w)push(i+w)}
    for(let i=0;i<n;i++) if(bg[i]) d[i*4+3]=0; }
  // connected components
  const lab=new Int32Array(n), comps=[]; 
  for(let i=0;i<n;i++) if(!lab[i]&&d[i*4+3]>20){ const id=comps.length+1,c={id,a:0,x0:w,x1:0,y0:h,y1:0},st=[i]; lab[i]=id;
    while(st.length){const p=st.pop(),x=p%w,y=(p/w)|0;c.a++;c.x0=Math.min(c.x0,x);c.x1=Math.max(c.x1,x);c.y0=Math.min(c.y0,y);c.y1=Math.max(c.y1,y);
      for(const q of [x?p-1:-1,x<w-1?p+1:-1,p-w,p+w]) if(q>=0&&q<n&&!lab[q]&&d[q*4+3]>20){lab[q]=id;st.push(q)}} comps.push(c)}
  comps.sort((a,b)=>b.a-a.a); const big=comps.filter(c=>c.a>1200).slice(0,5);
  console.log(name,w+'x'+h,had?'alpha':'white',big.map(c=>`${c.a}@${c.x0},${c.y0}-${c.x1},${c.y1}`).join(' | '));
  await Promise.all(big.map((c,k)=>{ const cw=c.x1-c.x0+1,ch=c.y1-c.y0+1,o=Buffer.alloc(cw*ch*4);
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y+c.y0)*w+x+c.x0; if(lab[i]===c.id) d.copy(o,(y*cw+x)*4,i*4,i*4+4)}
    // soften the edge: trim the white fringe, then feather
    if(!had) for(let r=0;r<2;r++){ const a=new Uint8Array(cw*ch); for(let i=0;i<a.length;i++)a[i]=o[i*4+3];
      for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=y*cw+x; if(!a[i])continue; const m=Math.min(x?a[i-1]:0,x<cw-1?a[i+1]:0,y?a[i-cw]:0,y<ch-1?a[i+cw]:0); if(m<a[i]) o[i*4+3]=r?Math.round((a[i]+m)/2):0; } }
    return sharp(o,{raw:{width:cw,height:ch,channels:4}}).webp({quality:88,alphaQuality:95}).toFile(`${out}/${name}${k?'-prop'+k:''}.webp`)}));
}));
