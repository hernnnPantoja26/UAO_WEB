# Carpeta de Recursos Multimedia

## Estructura
```
/media
  /images
    /zonas-verdes/     → foto1.jpg, foto2.jpg, foto3.jpg ...
    /biblioteca/       → foto1.jpg, foto2.jpg ...
    /cafeteria/        → foto1.jpg, foto2.jpg ...
    /general/          → Fotos para el mosaico de la sección Galería
  /audio
    zonas-verdes-ambiente.mp3
    biblioteca-ambiente.mp3
    cafeteria-ambiente.mp3
  /logo
    logo-uao.png       → Logo oficial UAO (PNG con transparencia, ~300px)
```

## Cómo agregar recursos

### 1. Logo UAO
- Coloca el archivo como `media/logo/logo-uao.png`
- En `index.html`, busca el comentario `<!-- LOGO UAO: reemplaza esta imagen -->`
- Reemplaza el bloque `.logo-box` por: `<img src="media/logo/logo-uao.png" alt="UAO" style="height:42px;" />`

### 2. Imagen Hero (banner principal)
- Coloca la imagen como `media/images/general/hero.jpg` (1920×1080px recomendado)
- En `css/styles.css`, busca `.hero-img-placeholder` y agrega: `background-image: url('../media/images/general/hero.jpg'); background-size: cover; background-position: center;`

### 3. Fotos de zonas
- Coloca los archivos en la carpeta correspondiente
- Abre `js/data.js` y actualiza el array `images` de cada zona:
  ```javascript
  images: [
    "media/images/zonas-verdes/foto1.jpg",
    "media/images/zonas-verdes/foto2.jpg",
  ]
  ```

### 4. Audios
- Coloca los archivos .mp3 en `media/audio/`
- En `js/data.js`, actualiza el campo `audio`:
  ```javascript
  audio: "media/audio/zonas-verdes-ambiente.mp3"
  ```

### 5. Galería general
- Coloca las fotos en `media/images/general/`
- En `js/data.js`, agrega entradas al array `GALLERY_IMAGES`:
  ```javascript
  { src: "media/images/general/foto1.jpg", alt: "Descripción", size: "large" }
  ```
  - size: "large" (ocupa 2 columnas), "tall" (ocupa 2 filas), "" (normal)
