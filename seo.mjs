import fs from 'node:fs'
import {guides} from './src/data/guides.js'
import {siteConfig as c} from './src/config/siteConfig.js'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const json=data=>'<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>'
export function generate(base,html,info){
 const live=!!base&&!c.demoMode
 if(base&&!/^https:\/\/[a-z0-9.-]+$/.test(base))throw Error('Set an HTTPS origin for websiteUrl')
 const paths=['/',...guides.map(g=>'/'+g.slug+'/')]
 const business=base+'/#business'
 Object.assign(info,{'@id':business,url:base+'/',image:base+'/feast.webp',hasMap:c.googleMapsUrl,servesCuisine:'Andhra'})
 const meta=(path,title,desc,img)=>`
 <meta name="robots" content="${live?'index,follow,max-image-preview:large':'noindex,nofollow'}">
 ${base?'<link rel="canonical" href="'+base+path+'">':''}
 ${c.googleVerification?'<meta name="google-site-verification" content="'+esc(c.googleVerification)+'">':''}
 <meta property="og:site_name" content="Vandana Catering"><meta property="og:locale" content="en_IN">
 <meta property="og:type" content="${path==='/'?'website':'article'}"><meta property="og:url" content="${base+path}">
 <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
 <meta property="og:image" content="${base+img}"><meta property="og:image:alt" content="${esc(title)}">
 <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${base+img}">`
 html=html.replace(/<meta name="robots"[\s\S]*?<link rel="preload"/,()=>meta('/','Vandana Catering Nellore | Wedding & Event Catering',html.match(/name="description" content="([^"]+)/)[1],'/feast.webp')+json(info)+'<link rel="preload"')
 fs.writeFileSync('dist/index.html',html)
 for(const [i,g] of guides.entries()){
 const path=paths[i+1],img='/images/'+g.image+'.webp',title=g.title+' | Vandana Catering'
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:base+'/'},{'@type':'ListItem',position:2,name:g.title,item:base+path}]}
 const page=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title}</title><meta name="description" content="${esc(g.summary)}">${meta(path,title,g.summary,img)}${json(crumbs)}
 <link rel="icon" href="/favicon.svg">
 <style>body{background:#fffbf2;color:#13382a;font:18px/1.65 system-ui;margin:0}main,footer{width:min(88%,800px);margin:40px auto}a{color:#835311}h1,h2{font:normal clamp(36px,6vw,66px)/1.1 Georgia}h2{font-size:30px;margin:42px 0 8px}img{width:100%;aspect-ratio:2;object-fit:cover;border-radius:12px}.btn{display:inline-block;background:#12392c;color:white;padding:12px 22px;border-radius:40px;text-decoration:none}footer{font-size:14px;border-top:1px solid #cfb989;padding-top:20px}footer img{width:45px;aspect-ratio:1;vertical-align:middle;margin-right:10px}</style></head>
 <body><main><a href="/">Vandana Catering</a> / ${esc(g.name)}<h1>${g.title}</h1><p>${g.summary}</p>
 <img src="${img}" alt="${g.alt}" fetchpriority="high"><small>Illustrative image · <a href="/#gallery">Browse our event photos</a></small>
 ${g.sections.map(([q,a])=>'<h2>'+q+'</h2><p>'+a+'</p>').join('')}
 <a href="/#contact" class="btn">Enquire about your event</a> &nbsp; <a href="/#dishes">View sample menu</a>
 <p>Vandana Catering · Pappula St, Pappula Veedhi, Nellore, Andhra Pradesh 524002 · +91 98493 68678</p></main>
 <footer><img src="/ma.png" alt="MA">Designed &amp; developed by MA Innovex Technologies</footer></body></html>`
 fs.mkdirSync('dist'+path,{recursive:true})
 fs.writeFileSync('dist'+path+'index.html',page)
 }
 if(live)fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${paths.map((p,i)=>'<url><loc>'+base+p+'</loc>'+ (i?['/images/'+guides[i-1].image+'.webp']:['/feast.webp',...Array.from({length:15},(_,j)=>'/images/gallery/'+j+(j?'.webp':'.png'))]).map(img=>'<image:image><image:loc>'+base+img+'</image:loc></image:image>').join('')+'</url>').join('')}</urlset>`)
 fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(live?'Sitemap: '+base+'/sitemap.xml':''))
}
