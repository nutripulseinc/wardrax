const fs=require('fs'),z=require('zlib'),{minify}=require('terser'),CC=require('clean-css');
(async()=>{let h=fs.readFileSync('/home/claude/techstrike/index.html','utf8');
const i=h.indexOf('<script type="module">')+22,j=h.indexOf('</script>',i);
const r=await minify(h.slice(i,j).replace(/\nwindow\.__ts=\{.*/,''),{module:true,compress:{passes:3,unsafe_math:false},mangle:true,format:{ascii_only:false}});
let a=h.slice(0,i),b=h.slice(j);a=a.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>'<style>'+new CC({level:1}).minify(c).styles+'</style>').replace(/\n\s*/g,'\n');
h=a+r.code+b;let mi=-1;h=h.replace(/data:image\/avif[^)]*/g,()=>++mi?'m'+(mi-1)+'.avif':'key.avif');h=h.replace(/manifest.webmanifest/,'manifest.webmanifest');fs.writeFileSync('/tmp/mn/new.html',h);
const br=z.brotliCompressSync(Buffer.from(h),{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_LGWIN]:24,[z.constants.BROTLI_PARAM_SIZE_HINT]:h.length}});fs.writeFileSync('/tmp/mn/p.br',br);console.log(h.length,br.length)})()
