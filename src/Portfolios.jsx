import React,{useEffect,useState,useRef} from 'react'
import {projects,reels,looks} from './data'

export function Reveal({children,className=''}) {
  const ref=useRef()
  useEffect(()=>{
    const node=ref.current
    if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    if(node.getBoundingClientRect().top<window.innerHeight*.94)return
    node.classList.add('waiting')
    const observer=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){node.classList.remove('waiting');observer.disconnect()}
    },{rootMargin:'0px 0px -4% 0px'})
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return <div className={'reveal '+className} ref={ref}>{children}</div>
}

export function PlayerMark({pause=false}){
  return <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="currentColor"><path d={pause?'M3 2H7V18H3ZM11 2H15V18H11Z':'M3 1L17 10L3 19Z'}/></svg>
}

function Info({title,italic,items,action,onClick}){
  return <Reveal className="info">
    <div><h2>{title} <em>{italic}</em></h2><button className="pill" onClick={onClick}>{action}</button></div>
    <div>{items.map(([label,description])=><details name="info" key={label}><summary>{label}<i aria-hidden="true"/></summary><p>{description}</p></details>)}</div>
  </Reveal>
}

function Reel({item,onClick}){
  const video=useRef()
  function preview(){
    if(matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches&&!navigator.connection?.saveData){
      video.current.play().catch(()=>{})
    }
  }
  function reset(){video.current.pause();video.current.currentTime=0}
  return <button className="reel" onPointerEnter={preview} onPointerLeave={reset} onClick={()=>{reset();onClick()}} aria-label={'Reproducir '+item.title+' de '+item.brand}>
    <div>
      <video ref={video} loop muted playsInline preload="none" poster={'/media/'+item.file+'.webp'} src={'/media/'+item.file+'.mp4'}/>
      <span className="play"><PlayerMark/></span>
      <span className="duration">0:{String(item.seconds).padStart(2,'0')}</span>
      <span className="reel-name">{item.brand}<small>{item.format}</small></span>
    </div>
  </button>
}
export function ReelDetail({selected}){
  const [active,set]=useState(selected)
  const r=reels[active]
  return <div className="screening">
    <video key={r.file} autoPlay controls playsInline preload="metadata" poster={'/media/'+r.file+'.webp'} aria-label={r.title+'. '+r.script} src={'/media/'+r.file+'.mp4'}/>
    <div><small>{r.brand} · {r.format}</small><h2>{r.title}</h2><p>{r.body}</p>
      <div className="film-list">{reels.map((r,i)=><button key={i} onClick={()=>set(i)} aria-pressed={active===i}><img alt="" src={'/media/'+r.file+'.webp'}/>{r.title}</button>)}</div>
    </div>
  </div>
}
export function UGC({open,contact}){
  return <section className="portfolio ugc">
    <div className="cinema">
      <div className="film-intro">
        <h1>UGC</h1><em>en movimiento</em>
        <p>Videos cortos en primera persona para mostrar cómo se usa tu producto en una rutina real.</p>
      </div>
      <div className="reels">{reels.map((r,i)=><Reel key={r.file} item={r} onClick={()=>open({type:'film',selected:i})}/>)}</div>
    </div>
    <p className="disclaimer">Videos de muestra con material de archivo y marcas ficticias.</p>
    <Info title="Del guion" italic="al video" action="Proponer un video" onClick={()=>contact('UGC')} items={[
      ['Idea y guion','Partimos de una duda de tu cliente. Definimos qué mostrar en los primeros segundos, cómo probarlo en cámara y con qué invitación cerrar el video.'],
      ['Formatos y entrega','Trabajo en vertical 9:16 para Reels, Shorts y TikTok. Podemos acordar versiones con subtítulos, tomas sin editar o varias aperturas para probar en anuncios.'],
      ['Uso orgánico y anuncios','Acordamos en qué canales se publicará la pieza, durante cuánto tiempo y si se usará en pauta. Para cotizar, incluye esos datos y la cantidad de videos que necesitas.']
    ]}/>
  </section>
}
function MovingCover({item}){
  const ref=useRef()
  const [playing,set]=useState(false)
  const pausedByUser=useRef(false)
  useEffect(()=>{
    const node=ref.current
    if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return
    const observer=new IntersectionObserver(([e])=>{
      if(!e.isIntersecting)node.pause()
      else if(!pausedByUser.current)node.play().catch(()=>{})
    },{threshold:.28})
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return <div className="moving-cover">
    <video ref={ref} onPlay={()=>set(true)} onPause={()=>set(false)} muted playsInline loop preload="none" poster={'/media/'+item.video+'.webp'} src={'/media/'+item.video+'.mp4'} aria-label={item.caption}/>
    <button aria-label={playing?'Pausar video':'Reproducir video'} onClick={()=>{
      pausedByUser.current=playing
      if(playing)ref.current.pause()
      else ref.current.play().catch(()=>{})
    }}><PlayerMark pause={playing}/></button>
  </div>
}
export function Creative({contact,Photo,open}){
  const [index,setIndex]=useState(0),p=projects[index]
  return <section className="portfolio creation">
    <div className="creative-intro">
      <h1>Creación de <em>contenido</em></h1>
      <p>De la idea al montaje, combino retrato, producto y video para lanzar colecciones en redes.</p>
    </div>
    <div className="switch">{projects.map((item,i)=><button key={item.brand} aria-pressed={index===i} onClick={()=>setIndex(i)}>{item.brand}</button>)}</div>
    <div className="story" key={index}>
      <div className="board">
        <MovingCover item={p}/>
        <button className="print" onClick={()=>open({type:'viewer',list:[p.photo],selected:p.photo})} aria-label="Ampliar retrato de campaña">
          <Photo id={p.photo} priority/><span>{p.brand}</span>
        </button>
      </div>
      <div className="treatment" aria-live="polite">
        <div className="samples"><span>{p.format}</span>{p.palette.map(c=><i aria-hidden="true" key={c} style={{background:c}}/>)}</div>
        <h2>{p.caption}</h2>
        <p>{p.concept}</p>
        <dl>{[['Objetivo',p.goal],['Mi papel',p.role],['Entregables',p.delivery]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </div>
    <p className="disclaimer">Conceptos de campaña para marcas ficticias.</p>
    <Info title="Colaboraciones" italic="en redes" action="Solicitar media kit" onClick={()=>contact('Media kit')} items={[
      ['Dirección creativa','Definimos el público, la historia y la paleta. Antes de producir, comparto referencias visuales y una propuesta de tomas para aprobar el concepto.'],
      ['Publicación y formatos','Una sesión puede convertirse en una serie de retratos, un carrusel y videos verticales. Definimos qué piezas irán en mis canales, en los de tu marca o en ambos.'],
      ['Audiencia y resultados','Para valorar una colaboración en mis canales, solicita el media kit con la audiencia y el alcance actuales. Acordamos qué medir según el objetivo, desde guardados hasta clics.']
    ]}/>
  </section>
}
export function Modeling({open,contact,Photo}){
  const [filter,select]=useState('Todo')
  const group=looks.filter(l=>filter==='Todo'||l.category===filter)
  return <section className="portfolio modeling">
    <div className="book-intro">
      <h1>Modelaje</h1>
      <div className="switch">{['Todo','Moda','Belleza','Accesorios'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>select(f)}>{f}</button>)}</div>
    </div>
    <div className={'book '+(group.length===2?'duo':'')} key={filter}>
      {group.map((look,i)=><button className="look" key={look.id} style={{'--delay':i*65+'ms'}} onClick={()=>open({type:'viewer',selected:look.id,list:group.map(x=>x.id),book:true})}>
        <div><Photo id={look.id} priority={i<2} large/><span aria-hidden="true">+</span></div>
        <strong>{look.title}</strong><small>{look.category}</small>
      </button>)}
    </div>
    <p className="disclaimer">Book de muestra con retratos generados y marcas ficticias.</p>
    <Info title="Para" italic="casting" action="Solicitar ficha de casting" onClick={()=>contact('Casting')} items={[
      ['Medidas y tallas','Puedes solicitar la ficha actualizada con estatura, contorno de busto, cintura y cadera, talla de ropa y calzado.'],
      ['Fotos naturales y video','Indica si necesitas fotos de frente, perfil y cuerpo entero, sin retoque y con luz natural, o una presentación en video para el casting.'],
      ['Sesiones y disponibilidad','Para consultar una fecha, envíame la ciudad, la duración de la sesión, el tipo de proyecto y los medios donde se utilizarán las imágenes.']
    ]}/>
  </section>
}
