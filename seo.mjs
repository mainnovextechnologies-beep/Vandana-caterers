import fs from 'node:fs'
import {guides} from './src/data/guides.js'
import {menus,poster} from './src/data/menus.js'
import {siteConfig as c} from './src/config/siteConfig.js'

const base=new URL(c.websiteUrl).origin
const live=!c.demoMode&&base.startsWith('https://')
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const json=data=>'<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>'
const title='Vandana Catering Nellore | Pure Vegetarian Wedding & Event Catering'
export const pages=[
 {path:'/',title,description:'Vandana Catering in Nellore since 2005. Pure vegetarian wedding, reception, birthday and event catering, Andhra meals and live counters. Contact Vinay for a quote.',image:'/images/social-preview.jpg',images:['/feast.webp','/images/mobile-feast.webp','/images/brand/vandana-logo.jpg',...menus.map(poster),...guides.map(g=>'/images/'+g.image+'.webp'),...Array.from({length:15},(_,i)=>'/images/gallery/'+i+(i?'.webp':'.png'))]},
 {path:'/menu/',title:'Pure Vegetarian Catering Menu in Nellore | Vandana Catering',description:'Explore Vandana Catering’s complete vegetarian menu in Nellore: tiffin and dinner menus, chaat, sweets, live counters, juices, ice cream and paan.',image:'/images/menus/dinner-menu.jpg',images:menus.map(poster)},
 ...guides.map(g=>({path:'/'+g.slug+'/',title:g.title+' | Vandana Catering',description:g.summary,image:'/images/'+g.image+'.webp',images:['/images/'+g.image+'.webp'],guide:g}))
]
const id=base+'/#business'
const business={'@type':'FoodEstablishment','@id':id,name:c.businessName,alternateName:['Vandana Caterers','వందన క్యాటరింగ్'],url:base+'/',logo:base+'/images/brand/vandana-logo.jpg',image:[base+'/images/brand/vandana-logo.jpg',base+'/images/social-preview.jpg'],description:pages[0].description,telephone:c.phone,foundingDate:'2005',address:{'@type':'PostalAddress',streetAddress:'Stone House Pet, Pappula Street',addressLocality:'Nellore',addressRegion:'Andhra Pradesh',postalCode:'524002',addressCountry:'IN'},areaServed:{'@type':'City',name:'Nellore'},hasMap:c.googleMapsUrl,servesCuisine:['Pure vegetarian','Andhra','South Indian','Indian','Vegetarian international'],hasMenu:base+'/menu/',contactPoint:[{'@type':'ContactPoint',telephone:c.phone,contactType:'customer service'},{'@type':'ContactPoint',telephone:c.alternatePhone,contactType:'customer service'}]}
const website={'@type':'WebSite','@id':base+'/#website',url:base+'/',name:c.businessName,publisher:{'@id':id},inLanguage:'en-IN'}
function structured(page){
 const graph=[business,website,{'@type':'WebPage','@id':base+page.path+'#webpage',url:base+page.path,name:page.title,description:page.description,isPartOf:{'@id':website['@id']},about:{'@id':id},inLanguage:'en-IN'}]
 if(page.path!=='/') graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:base+'/'},{'@type':'ListItem',position:2,name:page.path==='/menu/'?'Menu':page.guide.name,item:base+page.path}]})
 if(page.guide)graph.push({'@type':'Service',name:page.guide.title,description:page.description,provider:{'@id':id},areaServed:{'@type':'City',name:'Nellore'},url:base+page.path})
 if(page.path==='/menu/')graph.push({'@type':'Menu','@id':base+'/menu/#menu',name:'Vandana Catering pure vegetarian menu',url:base+'/menu/',hasMenuSection:menus.map(m=>({'@type':'MenuSection',name:m.title,description:m.description,url:base+'/menu/#'+m.slug,hasMenuSection:m.groups.map(g=>({'@type':'MenuSection',name:g.title,hasMenuItem:g.items.map(item=>({'@type':'MenuItem',name:item,suitableForDiet:'https://schema.org/VegetarianDiet'}))}))}))})
 return json({'@context':'https://schema.org','@graph':graph})
}
export function generate(html,page){
 const url=base+page.path
 const meta=[
  '<meta name="robots" content="'+(live?'index,follow,max-image-preview:large':'noindex,nofollow')+'">',
  '<link rel="canonical" href="'+url+'">',
  '<meta property="og:site_name" content="Vandana Catering">',
  '<meta property="og:locale" content="en_IN">',
  '<meta property="og:type" content="website">',
  '<meta property="og:url" content="'+url+'">',
  '<meta property="og:title" content="'+escape(page.title)+'">',
  '<meta property="og:description" content="'+escape(page.description)+'">',
  '<meta property="og:image" content="'+base+page.image+'">',
  '<meta property="og:image:alt" content="'+escape(page.title)+'">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<meta name="twitter:title" content="'+escape(page.title)+'">',
  '<meta name="twitter:description" content="'+escape(page.description)+'">',
  '<meta name="twitter:image" content="'+base+page.image+'">',
  page.path==='/'?'<link rel="preload" as="image" href="/images/mobile-feast.webp" fetchpriority="high">':'',
  structured(page)
 ].filter(Boolean).join('\n')
 html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+escape(page.title)+'</title>').replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escape(page.description)+'">').replace(/<meta name="google-site-verification" content="[^"]*">/,'<meta name="google-site-verification" content="'+escape(c.googleVerification)+'">').replace('<!-- SEO_PAGE -->',()=>meta)
 const dir='dist'+page.path
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'index.html',html)
 if(live)fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+pages.map(p=>'  <url><loc>'+base+p.path+'</loc>'+p.images.map(x=>'<image:image><image:loc>'+base+x+'</image:loc></image:image>').join('')+'</url>').join('\n')+'\n</urlset>\n')
 fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(live?'Sitemap: '+base+'/sitemap.xml\n':''))
}
