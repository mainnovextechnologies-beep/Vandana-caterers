import assert from 'node:assert/strict'
import fs from 'node:fs'
import {siteConfig as c} from './src/config/siteConfig.js'
import {destination,enquiry} from './src/utils/whatsapp.js'
import {menus,poster,thumb} from './src/data/menus.js'
import {pages} from './seo.mjs'
const msg=enquiry({Name:' A & B ',Guests:'35'})
assert.equal(destination({...c,demoMode:true},'call',msg),null)
assert.equal(destination(c,'call',msg),'tel:'+c.phone)
const url=new URL(destination(c,'chat',msg))
assert.equal(url.pathname,'/'+c.whatsapp)
assert.equal(url.searchParams.get('text'),msg)
assert(msg.includes('Name: A & B'))
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8')
const robots=fs.readFileSync('dist/robots.txt','utf8')
assert(robots.includes('Sitemap: '+c.websiteUrl+'/sitemap.xml'))
for(const page of pages){
 const html=fs.readFileSync('dist'+page.path+'index.html','utf8')
 assert(html.includes('MA Innovex Technologies'))
 assert(html.includes('index,follow,max-image-preview:large'))
 assert(html.includes('name="google-site-verification" content="'+c.googleVerification+'"'))
 assert(html.includes('rel="canonical" href="'+c.websiteUrl+page.path+'"'))
 assert(html.includes('application/ld+json'))
 assert(html.includes('<h1')&&html.includes('<main'))
 assert(sitemap.includes('<loc>'+c.websiteUrl+page.path+'</loc>'))
 for(const img of page.images)assert(fs.existsSync('dist'+img),img)
 for(const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g))JSON.parse(match[1])
}
const menuHtml=fs.readFileSync('dist/menu/index.html','utf8')
for(const menu of menus){
 assert(menuHtml.includes('id="'+menu.slug+'"'))
 assert(fs.existsSync('dist'+poster(menu)))
 assert(fs.existsSync('dist'+thumb(menu)))
 for(const group of menu.groups)for(const dish of group.items)assert(menuHtml.includes(dish.replaceAll('&','&amp;')),dish)
}
for(let i=0;i<15;i++)assert(fs.existsSync('dist/images/gallery/'+i+(i?'.webp':'.png')))
console.log('Passed: live contact configuration, 5 static SEO pages, verification tag, sitemap, robots, JSON-LD, all 6 full menus and all 15 gallery assets.')
