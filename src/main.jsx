import React, {useEffect,useLayoutEffect,useState,useRef,lazy,Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import {photos,services,email} from './data'
import {loadPhotos} from './storage'
import './style.css'
const Studio=lazy(()=>import('./Studio'))
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const mod=n=>(n+photos.length)%photos.length
const two=n=>String(n).padStart(2,'0')

function Seal(){
  const points=Array.from({length:480},(_,i)=>{
    const a=i*Math.PI/240,r=96+2.8*Math.cos(24*a)
    return [100+Math.cos(a)*r,100+Math.sin(a)*r].join(',')
  })
  return <svg className="seal" viewBox="0 0 200 200" role="img" aria-label="Modelo y creadora de contenido">
    <polygon points={points.join(' ')} fill="var(--pink)"/>
    <g fill="currentColor" className="ring">
      <path id="orbit" fill="none" d="M100 29A71 71 0 1 1 99.99 29"/>
      <text fontSize="16" fontWeight="550"><textPath href="#orbit" textLength="445" lengthAdjust="spacing">MODELO ✦ CREADORA DE CONTENIDO ✦ </textPath></text>
    </g>
    <g transform="translate(48,42) scale(.24) translate(-331,-520)" fill="currentColor">
      <path stroke="currentColor" strokeWidth="9" fill="none" d="M514 584C473 526 395 577 406 631C426 727 777 642 738 554C708 495 490 593 542 696C563 736 607 708 555 698C469 681 336 751 350 830C365 914 559 847 562 775C565 720 414 728 439 911"/>
      <path d="M533 675C544 595 640 526 722 546C665 517 518 581 533 675M529 695C382 701 250 873 439 872C284 862 386 715 529 695M435 866C432 744 525 732 549 748C491 733 443 795 440 866M626 675H748L738 730H674L657 815H713L702 870H646L619 1010H561Z"/>
    </g>
  </svg>
}
function Photo({id,large=false,priority=false,side=false}){
  const {name,alt,url}=photos[id]
  const high=id===0||id===2
  const path='/fotos/'+name+'-'
  return <img draggable="false" alt={alt} src={url||path+'800.webp'}
    srcSet={url?undefined:path+'480.webp 480w, '+path+'800.webp '+(high?'800':'765')+'w'+(high?', '+path+'1200.webp 1122w':'')}
    sizes={large?'(max-width: 720px) 100vw, 780px':side?'(max-width: 720px) 55vw, 25vw':'(max-width: 720px) 85vw, 37vw'}
    fetchPriority={priority?'high':side?'auto':'low'} decoding={priority?'sync':'async'}/>
}
function Mail(){
  return <svg width="20" height="16" viewBox="0 0 22 17" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="1" y="1" width="20" height="15" rx="2.2"/><path d="m2 3 9 6.5L20 3"/></svg>
}
function Header({contact,home}){
  const [open,set]=useState(false)
  const nav=useRef(),toggle=useRef()
  useEffect(()=>{
    const close=e=>{if(!nav.current.contains(e.target))set(false)}
    const key=e=>{if(e.key==='Escape'){set(false);toggle.current.focus()}}
    if(!open)return
    document.addEventListener('pointerdown',close)
    document.addEventListener('focusin',close)
    document.addEventListener('keydown',key)
    return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',key);document.removeEventListener('focusin',close)}
  },[open])
  return <header>
    <div className="nav" ref={nav}>
      <button type="button" className="menu" ref={toggle} aria-expanded={open} onClick={()=>set(!open)}>
        <i aria-hidden="true"/>{open?'Cerrar':'Menú'}
      </button>
      {open&&<nav onClick={()=>set(false)}>
        <a href="#inicio" onClick={home}>Portafolio</a>
        <a href="#servicios">Trabajemos juntos</a>
        {services.map(s=><a key={s.id} href={'#'+s.id}>{s.title}</a>)}
        <button onClick={contact}>Contacto</button>
      </nav>}
    </div>
    <a className="logo" href="#inicio" onClick={home}><img src="/ela-franco.svg" width="142" height="96" alt="Ela Franco"/></a>
    <button className="contact" onClick={contact}>Contacto <Mail/></button>
  </header>
}
function Direction({next=false,change}){
  return <button aria-label={next?'Foto siguiente':'Foto anterior'} className={'direction '+(next?'next':'prev')} onClick={()=>change(next?1:-1)}>
    <svg viewBox="0 0 55 28" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
      <path d="M1 14H53M40 1Q44 9 53 14Q44 19 40 27"/>
    </svg>
  </button>
}
function swipe(change){
  const start=useRef(null),moved=useRef(false)
  return {
    onPointerDown(e){start.current=e.clientX;moved.current=false},
    onPointerMove(e){if(start.current!=null&&Math.abs(e.clientX-start.current)>8)moved.current=true},
    onPointerUp(e){
      if(start.current==null)return
      const d=e.clientX-start.current
      if(Math.abs(d)>36){change(d<0?1:-1);moved.current=true}
      start.current=null
    },
    onPointerCancel(){start.current=null},
    onClickCapture(e){if(moved.current&&e.detail){e.stopPropagation();moved.current=false}}
  }
}
function Carousel({index,setIndex,expand,paused}){
  const [auto,play]=useState(!reduce()),[visible,show]=useState(true)
  const el=useRef()
  const change=step=>{play(false);setIndex(n=>mod(n+step))}
  const handlers=swipe(change)
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting))
    observer.observe(el.current)
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    if(!auto||paused||!visible)return
    const timer=setInterval(()=>{if(!document.hidden)setIndex(n=>mod(n+1))},9500)
    return ()=>clearInterval(timer)
  },[auto,visible,paused])
  useEffect(()=>{
    function key(e){if(!paused&&visible&&['ArrowLeft','ArrowRight'].includes(e.key))change(e.key==='ArrowLeft'?-1:1)}
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[visible,paused])
  return <section aria-roledescription="carrusel" aria-label="Portafolio de Ela Franco" className="carousel" ref={el}>
    <h1 className="sr">Ela Franco · Modelo y creadora de contenido</h1>
    <div className="stage">
      <div className="track" {...handlers}>
        {photos.map((p,id)=>{
          const place=mod(id-index+3)-3
          return <button key={id} data-place={place} className="photo" aria-hidden={Math.abs(place)>1} tabIndex={place===0?0:-1}
            aria-label={(place?'Seleccionar foto. ':'Ampliar foto. ')+p.alt}
            onClick={()=>{if(place)change(place);else {play(false);expand()}}}>
            <Photo id={id} priority={!place} side={Math.abs(place)===1}/>
          </button>
        })}
      </div>
      <Direction change={change}/><Direction change={change} next/>
      <Seal/>
    </div>
    <div className="progress">
      <span aria-live={auto?'off':'polite'}>{two(index+1)}</span>
      <div className="bar">
        {photos.map((_,i)=><button key={i} aria-label={'Ver foto '+(i+1)} aria-current={index===i?'true':undefined} onClick={()=>change(i-index)}/>)}
        <i style={{transform:'translateX('+index*100+'%)'}}/>
      </div>
      <span>{two(photos.length)}</span>
      <button className="pause" onClick={()=>play(!auto)} aria-label={auto?'Pausar carrusel':'Reproducir carrusel'}>
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d={auto?'M2 2H4.5V14H2ZM9.5 2H12V14H9.5Z':'M2 1L13 8L2 15Z'}/></svg>
      </button>
    </div>
  </section>
}
function Services({current}){
  return <section id="servicios" className="services">
    <h2>Trabajemos <em>juntos</em></h2>
    <div>{services.map(s=><a key={s.id} href={'#'+s.id} aria-current={current===s.id?'page':undefined}>{s.title}</a>)}</div>
  </section>
}
function Details({service,open}){
  return <section className="details">
    <h1>{service.title}</h1><p>{service.text}</p>
    <div className="campaigns">{service.projects.map(p=>
      <button className="project" key={p.id} onClick={()=>open({type:'project',project:p})}>
        <div><Photo id={p.id} large priority/></div>
        <span>{p.brand}<i aria-hidden="true">+</i></span>
        <small>{p.type}</small>
      </button>)}</div>
    <p className="note">Propuestas de ejemplo con marcas ficticias.</p>
  </section>
}
function Contact(){
  const [label,set]=useState('Copiar correo')
  return <div className="contactBody">
    <h2>Hablemos</h2>
    <a href={'mailto:'+email}>{email}</a>
    <button className="pill" onClick={async()=>{try{await navigator.clipboard.writeText(email);set('Correo copiado')}catch{set('Selecciona el correo para copiarlo')}}}>{label}</button>
    <small>Correo de ejemplo para el prototipo</small>
  </div>
}
function Modal({content,close,index,setIndex,contact}){
  const dialog=useRef()
  const p=content.project
  const move=d=>setIndex(n=>mod(n+d))
  const swipeEvents=swipe(move)
  useLayoutEffect(()=>{
    dialog.current.showModal()
    document.body.style.overflow='hidden'
    return ()=>{document.body.style.overflow=''}
  },[])
  return <dialog className={content.type} ref={dialog} onCancel={close} aria-label={p?p.brand:content.type==='viewer'?'Fotografía ampliada':'Contacto'}
    onClick={e=>{if(e.target===dialog.current)close()}}
    onKeyDown={e=>{if(content.type==='viewer'&&e.key.startsWith('Arrow')){if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}}>
    <button className="close" aria-label="Cerrar" onClick={close}><svg width="25" height="25" viewBox="0 0 26 26" stroke="currentColor" strokeWidth="1.5"><path d="M3 3L23 23M3 23L23 3"/></svg></button>
    {content.type==='viewer'?<>
      <div className="zoom" {...swipeEvents} key={index}><Photo id={index} large priority/></div>
      <Direction change={move}/><Direction change={move} next/>
    </>:p?<article>
      <Photo id={p.id} large/><div><small>{p.brand} · {p.type}</small><h2>{p.caption}</h2><p>{p.body}</p><button className="pill" onClick={contact}>Contacto</button></div>
    </article>:<Contact/>}
  </dialog>
}
function App(){
  const [page,go]=useState(location.hash.slice(1)),[content,open]=useState(null),[index,setIndex]=useState(0)
  const [version,update]=useState(0)
  const service=services.find(s=>s.id===page)
  const contact=()=>open({type:'contactDialog'})
  useEffect(()=>{
    loadPhotos().then(()=>update(1)).catch(()=>{})
    const hash=()=>{open(null);go(location.hash.slice(1))}
    window.addEventListener('hashchange',hash)
    return ()=>window.removeEventListener('hashchange',hash)
  },[])
  useLayoutEffect(()=>{
    document.title='Ela Franco — '+(service?.title||'Portafolio')
    if(page==='servicios')document.getElementById('servicios')?.scrollIntoView({behavior:reduce()?'instant':'smooth'})
    else window.scrollTo(0,0)
  },[page])
  function home(){window.scrollTo({top:0,behavior:'smooth'});setIndex(0)}
  if(page==='fotos')return <Suspense fallback={<p>Cargando fotos…</p>}><Studio key={version} refresh={()=>update(n=>n+1)}/></Suspense>
  return <>
    <Header contact={contact} home={home}/>
    <main>
      {service?<Details service={service} open={open} key={page}/>:<Carousel index={index} setIndex={setIndex} expand={()=>open({type:'viewer'})} paused={!!content}/>}
      <Services current={page}/>
    </main>
    <footer><a href="#inicio" onClick={home}>© Ela Franco</a><button onClick={contact}>Contacto <Mail/></button></footer>
    {content&&<Modal key={content.type} content={content} close={()=>open(null)} index={index} setIndex={setIndex} contact={contact}/>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
