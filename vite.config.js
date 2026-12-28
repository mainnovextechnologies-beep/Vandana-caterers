import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {guides} from './src/data/guides.js'
import fs from 'node:fs'
export default defineConfig({plugins:[react(),{
 name:'local-guides',
 configureServer(server){
  server.middlewares.use((req,res,next)=>{
    const guide=guides.find(g=>req.url==='/'+g.slug+'/')
    if(!guide)return next()
    const path='dist/'+guide.slug+'/index.html'
    if(!fs.existsSync(path))return next()
    res.setHeader('Content-Type','text/html; charset=utf-8')
    res.end(fs.readFileSync(path))
  })
 }
}]})
