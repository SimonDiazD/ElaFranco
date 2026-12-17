export const photos = [
  ['tulipanes','Primer plano de Ela entre tulipanes rosas y blancos'],
  ['gabardina','Ela sentada con una gabardina color arena'],
  ['labial','Ela aplicándose brillo de labios'],
  ['zapatillas','Estilismo con zapatillas burdeos y accesorios dorados'],
  ['denim','Ela con camiseta blanca y jeans claros'],
  ['gafas','Retrato de perfil con gafas oscuras y chaqueta de cuero']
].map(([name,alt])=>({name,alt}))

export const services = [
  {id:'creacion-de-contenido',title:'Creación de contenido',image:4},
  {id:'ugc',title:'UGC',image:2},
  {id:'modelaje',title:'Modelaje',image:5}
]
export const email='hola@elafranco.com'
export const projects=[
  {brand:'Casa Dalia',video:'flores',photo:0,caption:'Entre tulipanes',goal:'Presentar una colección de primavera a quienes eligen flores para regalar.',concept:'Un corte nos lleva del jardín al estudio. Los tulipanes pasan de ser un ramo a enmarcar un rostro, con el mismo rosa en los pétalos y el maquillaje.',delivery:'Un reel de lanzamiento y tres historias para Instagram.',role:'Concepto, dirección de arte y modelaje',palette:['#f9becc','#fff1d3','#78825d'],format:'Reel + historias'},
  {brand:'Orilla Denim',video:'denim',photo:4,caption:'Una mañana en denim',goal:'Mostrar la suavidad de un jean de uso diario sin depender de una ficha de producto.',concept:'Una pluma cae sobre una pila de jeans. La siguiente toma acerca la tela a la piel. El azul y el blanco unen la foto de producto y el retrato.',delivery:'Un carrusel de cinco imágenes para Instagram y un video corto para TikTok.',role:'Guion, estilismo y edición',palette:['#b8cee7','#fcfbf2','#475a75'],format:'Carrusel + video'}
]
export const reels=[
  {brand:'Miel Studio',file:'tonos',seconds:9,format:'Prueba de color',title:'Tres tonos de rosa',body:'Comparo tres tonos sobre la piel en una misma toma para que se aprecie la diferencia con luz natural.',script:'¿Cuál de estos tres rosas? Los pruebo con luz natural. Me quedo con el del medio.'},
  {brand:'Bruma',file:'bruma',seconds:10,format:'Ritual cotidiano',title:'Antes de salir',body:'Integro el perfume en el último gesto de la mañana. Una pregunta al cierre invita a compartir un recuerdo.',script:'Mi último paso al vestirme. Un toque en la muñeca. ¿A qué huele tu mañana?'},
  {brand:'Lino Skin',file:'ritual',seconds:8,format:'Tutorial',title:'Paso a paso',body:'Resuelvo una duda sobre el orden de aplicación con tres planos cortos de una rutina de cuidado facial.',script:'¿En qué orden van? Después de limpiar, el sérum. Termino con la crema.'}
]
export const looks=[
  {id:5,category:'Accesorios',title:'Óptica Nueve'},
  {id:1,category:'Moda',title:'Forma Atelier'},
  {id:0,category:'Belleza',title:'Casa Dalia'},
  {id:4,category:'Moda',title:'Orilla Denim'},
  {id:2,category:'Belleza',title:'Miel Studio'},
  {id:3,category:'Accesorios',title:'Paso Sur'}
]
