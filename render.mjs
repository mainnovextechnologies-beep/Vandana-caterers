import {generate} from "./seo.mjs"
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
let html=fs.readFileSync('dist/index.html','utf8').replace('<div id="root"></div>',()=>'<div id="root">'+renderToString(React.createElement(App))+'</div>')
generate(base,html,info)
}finally{await server.close()}
