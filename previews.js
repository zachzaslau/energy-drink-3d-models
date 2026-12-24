const extraTextures=new Array(13)
const loadedSheets=new Map()
function labelImage(index){
 const group=Math.floor(index/2)
 if(!loadedSheets.has(group)){
  const job=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='textures/'+group+'.js'
   script.onload=()=>resolve()
   script.onerror=()=>{loadedSheets.delete(group);reject(Error('Unable to open '+script.src+'. Extract the entire ZIP before opening the studio.'))}
   document.head.append(script)
  })
  loadedSheets.set(group,job)
 }
 return loadedSheets.get(group).then(()=>extraTextures[index])
}
