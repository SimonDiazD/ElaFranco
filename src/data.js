export const photos = [
  ['tulipanes','Primer plano de Ela entre tulipanes rosas y blancos'],
  ['gabardina','Ela sentada con una gabardina color arena'],
  ['labial','Ela aplicándose brillo de labios'],
  ['zapatillas','Estilismo con zapatillas burdeos y accesorios dorados'],
  ['denim','Ela con camiseta blanca y jeans claros'],
  ['gafas','Retrato de perfil con gafas oscuras y chaqueta de cuero']
].map(([name,alt])=>({name,alt}))

export const services = [
  {id:'creacion-de-contenido',title:'Creación de contenido',text:'Creo series de fotos y videos para que cada colección tenga una historia propia en redes.',projects:[
    {id:4,brand:'Orilla Denim',type:'Carrusel de moda',caption:'Una mañana en denim',body:'El clásico dúo de jeans y camiseta blanca visto en movimiento. El carrusel alterna retratos espontáneos con detalles del corte y la textura del denim.'},
    {id:0,brand:'Casa Dalia',type:'Dirección creativa',caption:'Entre tulipanes',body:'Una serie de retratos para presentar la colección de primavera de una floristería. Los pétalos enmarcan el rostro y marcan la paleta de toda la sesión.'}
  ]},
  {id:'ugc',title:'UGC',text:'Pruebo productos frente a cámara y cuento cómo los uso en mi día a día.',projects:[
    {id:2,brand:'Miel Studio',type:'Rutina de belleza',caption:'Un toque de brillo',body:'Una demostración breve del tinte labial en luz natural. La primera toma muestra la textura del aplicador y la última, cómo queda el color sobre los labios.'},
    {id:3,brand:'Paso Sur',type:'Estilismo en video',caption:'Del armario a la calle',body:'Un video en primera persona sobre cómo combinar unas zapatillas burdeos con prendas básicas. Empiezo por el calzado y termino con un plano completo del conjunto.'}
  ]},
  {id:'modelaje',title:'Modelaje',text:'Trabajo frente a cámara en campañas de moda, catálogos y editoriales de belleza.',projects:[
    {id:5,brand:'Óptica Nueve',type:'Campaña de accesorios',caption:'Luz de perfil',body:'Una sesión en estudio para una colección de gafas de sol. El gesto de ajustar la montura deja ver la estructura de las lentes y el acabado dorado de las varillas.'},
    {id:1,brand:'Forma Atelier',type:'Editorial de moda',caption:'Tonos de arena',body:'Una gabardina en tonos cálidos protagoniza esta editorial de entretiempo. Las poses en reposo dejan ver la caída de la tela sobre el cuerpo.'}
  ]}
]
export const email = 'hola@elafranco.com'
