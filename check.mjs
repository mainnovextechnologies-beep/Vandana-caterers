import assert from 'node:assert/strict'
import fs from 'node:fs'
import {siteConfig as c} from './src/config/siteConfig.js'
import {destination,enquiry} from './src/utils/whatsapp.js'
const msg=enquiry({Name:' A & B ',Guests:'35'})
for(const action of ['call','chat'])assert.equal(destination({...c,demoMode:true},action,msg),null)
const live={...c,demoMode:false}
assert.equal(destination(live,'call'),'tel:'+c.phone)
const url=new URL(destination(live,'chat',msg))
assert.equal(url.pathname,'/'+c.whatsapp)
assert.equal(url.searchParams.get('text'),msg)
assert(msg.includes('Name: A & B'))
const html=fs.readFileSync('dist/index.html','utf8')
for(const word of ['MA Innovex Technologies','ma.png','Mourya Teja','vidya sagar','Sriram Dhanush',c.websiteUrl&&!c.demoMode?'index,follow':'noindex,nofollow'])assert(html.includes(word))
for(let i=0;i<15;i++)assert(fs.existsSync('dist/images/gallery/'+i+(i?'.webp':'.png')))
console.log('Contact and build checks passed')
