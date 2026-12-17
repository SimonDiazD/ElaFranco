import {photos} from './data'
function db(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('ela',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('fotos')
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>reject(req.error)
  })
}
export async function loadPhotos(){
  const store=(await db()).transaction('fotos').objectStore('fotos')
  await Promise.all(photos.map((p,i)=>new Promise(resolve=>{
    const req=store.get(i)
    req.onsuccess=()=>{
      if(p.url)URL.revokeObjectURL(p.url)
      p.url=req.result?URL.createObjectURL(req.result):null
      if(!p.defaultAlt)p.defaultAlt=p.alt
      p.alt=p.url?'Portafolio de Ela Franco, foto '+(i+1):p.defaultAlt
      resolve()
    }
    req.onerror=resolve
  })))
}
export async function savePhotos(values){
  const connection=await db()
  await new Promise((resolve,reject)=>{
    const tx=connection.transaction('fotos','readwrite')
    const store=tx.objectStore('fotos')
    values.forEach((file,i)=>{if(file===null)store.delete(i);else if(file)store.put(file,i)})
    tx.oncomplete=resolve
    tx.onabort=()=>reject(tx.error)
  })
  await loadPhotos()
}
