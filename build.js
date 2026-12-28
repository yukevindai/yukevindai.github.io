import * as esbuild from 'esbuild'
import {copyFileSync,cpSync,mkdirSync,writeFileSync} from 'node:fs'
import {pages} from './src/pages.js'

for (const [name,html] of Object.entries(pages)) writeFileSync(name+'.html',html)
if(process.argv.includes('--serve')){
  const ctx=await esbuild.context({})
  const {port}=await ctx.serve({servedir:'.',host:'127.0.0.1',port:5173})
  console.log('Preview at http://127.0.0.1:'+port)
} else {
  mkdirSync('dist',{recursive:true})
  for(const file of [...Object.keys(pages).map(name=>name+'.html'),'style.css','site.js']){
    copyFileSync(file,'dist/'+file)
  }
  cpSync('assets','dist/assets',{recursive:true})
}
