// Imports the brand's own policy text. node tools/legal.mjs <folder with downloaded pages>
import fs from 'fs'; const [src]=process.argv.slice(2);
for(const p of ['privacy-policy','terms-of-service']){ let h=fs.readFileSync(`${src}/policies_${p}.html`,'utf8').match(/<div class="shopify-policy__body">([\s\S]*?)<\/main>/)?.[1]||''; 
 h=h.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<(\/?)(h[1-6]|p|ul|ol|li|strong|em|a|br)\b([^>]*)>/gi,(m,c,t,a)=>{t=t.toLowerCase();if(/h[1-6]/.test(t))t='h2';const hr=t==='a'&&!c&&(a.match(/href="(https?:[^"]*|mailto:[^"]*)"/)||[])[1];return `\u0001${c}${t}${hr?` href="${hr}"`:''}\u0002`}).replace(/<[^>]+>/g,'').replace(/\u0001/g,'<').replace(/\u0002/g,'>').replace(/<p>\s*<\/p>/g,'').trim();
 fs.writeFileSync(`data/${p}.html`,h); console.log(p,h.length) }
