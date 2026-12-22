// Separates loose ingredients from the cups (run after cutout.mjs).
import sharp from 'sharp'; import fs from 'fs';
const D='src/img/';
async function cut(from,to,poly){ const buf=fs.readFileSync(D+from+'.webp'),m=await sharp(buf).metadata();
  const shape=typeof poly==='string'?poly:`<polygon points="${poly.map(p=>p.join()).join(' ')}"/>`;
  const svg=Buffer.from(`<svg width="${m.width}" height="${m.height}" xmlns="http://www.w3.org/2000/svg">${shape}</svg>`);
  const r=await sharp(buf).composite([{input:svg,blend:'dest-in'}]).png().toBuffer();
  const t=await sharp(r).trim({background:{r:0,g:0,b:0,alpha:0},threshold:8}).webp({quality:88}).toBuffer(); return [D+to+'.webp',t] }
const E=(x,y,a,b=a,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`;
const all=await Promise.all([
 cut('froyo-chocolate','prop-chocolate',[[0,600],[181,600],[181,818],[0,818]]), cut('froyo-chocolate','froyo-chocolate',[[0,0],[692,0],[692,818],[182,818],[182,600],[0,600]]),
 cut('froyo-biscuit','prop-biscuit',[[0,480],[329,480],[329,679],[0,679]]), cut('froyo-biscuit','froyo-biscuit',[[0,0],[831,0],[831,679],[333,679],[331,480],[0,480]]),
 cut('classic-honey','prop-dipper',[[0,360],[306,360],[320,576],[0,576]]), cut('classic-honey','classic-honey',[[0,0],[871,0],[871,576],[325,576],[308,360],[0,360]]),
 cut('smoothie','prop-strawberry','<path d="M221 550H402L418 700V832H330C295 824 278 800 266 768C252 734 228 712 221 640Z"/>'), cut('smoothie','prop-mango',[[0,640],[210,640],[212,732],[255,744],[256,864],[0,864]]),
 cut('proteini','top-blueberry',E(304,99,45,50)), cut('proteini','top-blackberry',E(204,100,49,45)), cut('energia','top-banana',E(212,132,56,52)),
]);
for(const [f,b] of all) fs.writeFileSync(f,b);
for(const [a,b] of [['froyo-honey-prop1','prop-honeycomb'],['classic-hazelnut-prop1','prop-hazelnut'],['chino-prop1','prop-cocoa']]) if(fs.existsSync(D+a+'.webp')) fs.renameSync(D+a+'.webp',D+b+'.webp');
for(const f of fs.readdirSync('src/img')) if(/-prop\d|froyo-plain|classic-plain/.test(f)) fs.unlinkSync(D+f);
