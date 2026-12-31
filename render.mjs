import {createServer} from 'vite'
import fs from 'node:fs'
import React from 'react'
import {renderToString} from 'react-dom/server'
import {siteConfig as c} from './src/config/siteConfig.js'
const server=await createServer({optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false},appType:'custom'})
try{
const App=(await server.ssrLoadModule('/src/App.jsx')).default
const base=c.websiteUrl?new URL(c.websiteUrl).origin:''
const info={'@context':'https://schema.org','@type':'FoodEstablishment',name:c.businessName,alternateName:'వందన కాటరింగ్',telephone:c.phone,areaServed:'Nellore',address:{'@type':'PostalAddress',streetAddress:'Pappula St, Pappula Veedhi',addressLocality:'Nellore',addressRegion:'Andhra Pradesh',postalCode:'524002',addressCountry:'IN'},makesOffer:{'@type':'Offer',itemOffered:{'@type':'Service',name:'Wedding and event catering in Nellore'}}}
let html=fs.readFileSync('dist/index.html','utf8').replace('<div id="root"></div>',()=>'<div id="root">'+renderToString(React.createElement(App))+'</div>').replace('</head>','<script type="application/ld+json">'+JSON.stringify(info)+'</script></head>')
if(base){
html=html.replace('noindex,nofollow','index,follow').replace('</head>',`<link rel="canonical" href="${base}/"><meta property="og:image" content="${base}/feast.webp"><meta property="og:url" content="${base}/"></head>`)
fs.writeFileSync('dist/sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>`)
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base+'/sitemap.xml':''))
fs.writeFileSync('dist/index.html',html)
}finally{await server.close()}
