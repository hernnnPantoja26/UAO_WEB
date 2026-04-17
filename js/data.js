/**
 * data.js — Contenido de las Zonas del Campus UAO
 *
 * INSTRUCCIONES PARA AGREGAR CONTENIDO MULTIMEDIA:
 * 1. Coloca las imágenes en:  media/images/<nombre-zona>/
 * 2. Coloca los audios en:    media/audio/
 * 3. Coloca los videos en:    media/video/ (opcional)
 * 4. Actualiza los campos "images" y "audio" abajo con los nombres de los archivos.
 *
 * Estructura de carpetas recomendada:
 * /media
 *   /images
 *     /zonas-verdes/  → foto1.jpg, foto2.jpg, ...
 *     /biblioteca/    → foto1.jpg, ...
 *     /cafeteria/     → foto1.jpg, ...
 *   /audio
 *     zonas-verdes-ambiente.mp3
 *     biblioteca-ambiente.mp3
 *     cafeteria-ambiente.mp3
 *   /logo
 *     logo-uao.png
 */

const ZONAS_DATA = {

  biblioteca: {
    id: "biblioteca",
    name: "Zonas Verdes",
    category: "Exterior",
    categoryClass: "",
    categoryIcon: "fa-tree",
    description: "Las zonas verdes de la Universidad Autónoma de Occidente son espacios naturales que invitan al descanso, la conversación y el estudio al aire libre. Rodeadas de vegetación, estas áreas representan un punto de encuentro entre la vida académica y el bienestar estudiantil, ofreciendo un ambiente tranquilo en contraste con la dinámica del salón de clases.",
    fotos: "6 imágenes",
    horario: "6:00 AM — 10:00 PM",
    aforo: "Abierto al campus",
    // REEMPLAZA estas rutas con tus archivos reales:
    images: [
      "media/images/zonas-verdes/foto1.jpg",
      "media/images/zonas-verdes/foto2.png",
      "media/images/zonas-verdes/foto3.jpg",
    ],
    // REEMPLAZA con la ruta real del audio:
    audio: "media/audio/zonas-verdes-ambiente.mp3"
  },

  cafeteria: {
    id: "cafeteria",
    name: "CRAI",
    category: "Académica",
    categoryClass: "academica",
    categoryIcon: "fa-graduation-cap",
    description: "La Biblioteca de la UAO es el corazón del ecosistema académico universitario. Cuenta con salas de lectura individual y colectiva, acceso a bases de datos especializadas y una amplia colección bibliográfica. Su arquitectura favorece la concentración y el trabajo colaborativo, siendo uno de los espacios más frecuentados por la comunidad estudiantil.",
    fotos: "2 imágenes",
    horario: "24 horas",
    aforo: "Alta — Sala principal",
    images: [
      "media/images/biblioteca/foto1.png",
      "media/images/biblioteca/foto2.jpg",
    ],
    audio: "media/audio/biblioteca-ambiente.mp3"
  },

  cafeteria2: {
    id: "cafeteria2",
    name: "Cafetería Central",
    category: "Social",
    categoryClass: "social",
    categoryIcon: "fa-users",
    description: "La Cafetería Central es el núcleo de la vida social del campus. Con su ambiente dinámico y bullicioso, concentra la mayor diversidad de estudiantes a cualquier hora del día. Aquí convergen conversaciones académicas, pausas activas y momentos de descanso, convirtiéndola en un espacio esencial para entender la identidad estudiantil de la UAO.",
    fotos: "2 imágenes",
    horario: "7:00 AM — 8:00 PM",
    aforo: "Media-Alta",
    images: [
      "media/images/cafeteria/foto1.jpeg",
      "media/images/cafeteria/foto2.jpg",
    ],
    audio: "media/audio/cafeteria-ambiente.mp3"
  }

};

/**
 * GALERÍA GENERAL — agrega aquí todas las imágenes del mosaico principal.
 * Ejemplo: { src: "media/images/general/foto1.jpg", alt: "Descripción foto", size: "large" }
 * Valores de size: "large" | "tall" | "" (normal)
 */
const GALLERY_IMAGES = [
  { src: "media/images/general/hero.jpg", alt: "Vista general del campus", size: "large" },
  { src: "media/images/general/foto1.jpg", alt: "Zonas verdes UAO", size: "large" },
  { src: "media/images/general/foto2.jpg", alt: "Campus UAO", size: "" },
  { src: "media/images/general/foto3.jpg", alt: "Universidad", size: "" },
  { src: "media/images/general/foto4.jpg", alt: "Edificio principal", size: "" },
  { src: "media/images/general/foto5.jpg", alt: "Instalaciones UAO", size: "" },
  { src: "media/images/general/foto6.jpg", alt: "Campus universitario", size: "large" },
];
