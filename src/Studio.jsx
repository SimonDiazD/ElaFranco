import React,{useState,useEffect} from 'react'
import {photos} from './data'
import {savePhotos} from './storage'
import './studio.css'
const isImage=name=>/\.(jpe?g|png|webp|avif)$/i.test(name)
export default function Studio({refresh}){
 const [files,setFiles]=useState([]),[selected,select]=useState(0),[edits,setEdits]=useState([]),[error,report]=useState(''),[busy,setBusy]=useState(false)
 useEffect(()=>()=>files.forEach(f=>URL.revokeObjectURL(f.url)),[files])
 async function read(e){
  const input=[...e.target.files]
  e.target.value=''
  if(!input.length)return
  setBusy(true);report('')
  try{
    const list=[]
    let size=0
    for(const f of input){
      if(isImage(f.name))list.push(f)
      else if(/\.zip$/i.test(f.name)){
        const {unzipSync}=await import('fflate')
        const result=unzipSync(new Uint8Array(await f.arrayBuffer()),{filter:entry=>{
          if(!isImage(entry.name)||/__MACOSX|\/\._/.test(entry.name))return false
          size+=entry.originalSize
          if(size>240000000)throw Error()
          return true
        }})
        Object.keys(result).sort().forEach(k=>list.push(new File([result[k]],k.split('/').pop())))
      }
    }
    if(!list.length)throw Error()
    const images=[]
    for(const file of list.slice(0,60)){
      const img=new Image()
      img.src=URL.createObjectURL(file)
      try{await img.decode();images.push({file,url:img.src})}catch{URL.revokeObjectURL(img.src)}
    }
    if(!images.length)throw Error()
    setFiles(images);setEdits([])
  }catch{report('No pude leer las fotos. Prueba con archivos JPG, PNG, AVIF o WebP, o con un ZIP de hasta 240 MB sin contraseña.')}
  finally{setBusy(false)}
 }
 function assign(val){
   const next=edits.slice()
   next[selected]=val;setEdits(next);select((selected+1)%6)
 }
 async function save(){
   setBusy(true)
   try{await savePhotos(edits.map(v=>v?.file??null));refresh();location.hash='inicio'}
   catch{report('No se han guardado los cambios. Comprueba el espacio y los permisos de almacenamiento.');setBusy(false)}
 }
 return <main className="studio">
  <a href="#inicio">Volver al portafolio</a>
  <h1>Fotos del portafolio</h1>
  <p>Elige una posición y luego una foto para sustituirla. La primera abre el carrusel. Los cambios también se aplican a las páginas de servicios y solo se guardan en este navegador.</p>
  <div className="slots">{photos.map((p,i)=><button aria-pressed={i===selected} key={i} onClick={()=>select(i)}>
   <img alt={p.alt} src={edits[i]?.url||(edits[i]!==null&&p.url)||'/fotos/'+p.name+'-480.webp'}/>{i+1}
  </button>)}</div>
  <label>Importar fotos o un ZIP<input type="file" accept=".zip,.png,.jpg,.jpeg,.avif,.webp" multiple onChange={read} disabled={busy}/></label>
  {error&&<p role="alert">{error}</p>}
  <div className="choices">{files.map((f,i)=><button key={i} onClick={()=>assign(f)}><img src={f.url} alt={f.file.name}/></button>)}</div>
  <div className="actions"><button className="pill" disabled={busy} onClick={save}>{busy?'Procesando…':'Guardar y ver'}</button>
    <button onClick={()=>assign(null)}>Restaurar foto {selected+1}</button>
    <button onClick={()=>setEdits(photos.map(()=>null))}>Restaurar todas</button></div>
 </main>
}
