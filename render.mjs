import {generate, pages} from './seo.mjs'
import {createServer} from 'vite'
import fs from 'node:fs'
import React from 'react'
import {renderToString} from 'react-dom/server'

const server=await createServer({optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false},appType:'custom'})
try{
 const App=(await server.ssrLoadModule('/src/App.jsx')).default
 const template=fs.readFileSync('dist/index.html','utf8')
 for(const page of pages){
  const body=renderToString(React.createElement(App,{path:page.path}))
  const html=template.replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')
  generate(html,page)
 }
}finally{await server.close()}
