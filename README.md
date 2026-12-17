# ElaFranco

Portafolio de modelaje, creación de contenido y UGC en React y Vite.

[Ver el prototipo](https://elafranco-portfolio.sedatemyrtle512.chatgpt.site/) · [Descargar código y recursos](https://github.com/SimonDiazD/ElaFranco/archive/refs/heads/main.zip)

## Desarrollo local

Usa Node.js 22.12 o posterior de la serie 22, o Node.js 24, con npm.

```sh
git clone https://github.com/SimonDiazD/ElaFranco.git
cd ElaFranco
npm ci
npm run dev
```

Si descargaste el ZIP, descomprímelo y abre la terminal en la carpeta que contiene `package.json`. Ejecuta los dos últimos comandos. Abre la dirección local que muestra Vite.

## Edición

| Archivo o carpeta | Contenido |
| --- | --- |
| `src/main.jsx` | Portada, navegación, carrusel y ventanas de detalle |
| `src/Portfolios.jsx` | Creación de contenido, UGC y modelaje |
| `src/data.js` | Correo, campañas, fotografías y videos |
| `src/style.css` y `src/edition.css` | Identidad visual, animaciones y diseño adaptable |
| `public/` | Logos, fotos, videos y portadas de video |

Los retratos generados, las campañas y el correo son de muestra. Consulta los [créditos](CREDITOS.md) para conocer las fuentes de los videos.

La ruta `/#fotos` permite probar imágenes individuales o un ZIP en el navegador. Las fotos importadas solo se guardan en ese navegador. Para cambiar las fotos de la web publicada, actualiza los archivos de `public/fotos/` y sus referencias y descripciones en `src/data.js`, y vuelve a desplegar el proyecto.

## Producción

Ejecuta `npm run build` para generar el sitio estático en `dist/`. Puedes revisarlo con `npm run preview`. Este repositorio no despliega los cambios automáticamente en ChatGPT Sites.

## Versiones

- [v1.1.0](https://github.com/SimonDiazD/ElaFranco/tree/v1.1.0) incluye el menú lateral, el book filtrable, los videos UGC y la galería de campañas.
- [v1.0.0](https://github.com/SimonDiazD/ElaFranco/tree/v1.0.0) conserva el prototipo inicial.
