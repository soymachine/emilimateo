// Contenido compartido por las tres versiones de la web.
// MAQUETA: teléfono, correo, zona y opiniones son de ejemplo.

export const BRAND = "Emili Mateo"

export const CONTACT = {
  phone: "600 000 000",
  phoneHref: "tel:+34600000000",
  whatsapp: "https://wa.me/34600000000?text=Hola%20Emili%2C%20quer%C3%ADa%20pedir%20presupuesto",
  email: "info@ejemplo.es",
  zone: "[Tu ciudad] y pueblos de alrededor",
  hours: ["Lunes a viernes, de 8:00 a 19:00", "Sábados, con cita"],
}

export type ServiceId = "ventanas" | "puertas" | "toldos" | "mamparas" | "verjas"

export const SERVICES: {
  id: ServiceId
  name: string
  short: string
  text: string
  img: string
  main?: boolean
}[] = [
  {
    id: "ventanas",
    name: "Ventanas",
    short: "Correderas, abatibles y oscilobatientes",
    text: "Correderas, abatibles, oscilobatientes y con rotura de puente térmico. Menos ruido, menos frío y menos gasto en calefacción.",
    img: "/img/ventana-panoramica.webp",
    main: true,
  },
  {
    id: "puertas",
    name: "Puertas",
    short: "De entrada, terraza y seguridad",
    text: "De entrada, de terraza, correderas y de seguridad. A medida y con el acabado que elijas.",
    img: "/img/puerta-metalica.webp",
    main: true,
  },
  {
    id: "toldos",
    name: "Toldos",
    short: "Brazo extensible, punto recto y cofre",
    text: "Brazo extensible, punto recto y cofre. Manuales o motorizados.",
    img: "/img/toldo2.webp",
  },
  {
    id: "mamparas",
    name: "Mamparas",
    short: "De ducha y bañera en vidrio templado",
    text: "De ducha y bañera, fijas, correderas o abatibles, en vidrio templado.",
    img: "/img/mampara.webp",
  },
  {
    id: "verjas",
    name: "Verjas y rejas",
    short: "Rejas, cancelas y vallados",
    text: "Rejas de ventana, cancelas y vallados. Seguridad sin perder estética.",
    img: "/img/verja.webp",
  },
]

export const JOB_TYPES = ["Ventanas", "Puertas", "Toldos", "Mamparas", "Verjas / rejas", "Otro trabajo"]

export type Work = { cat: ServiceId; img: string; alt: string; caption: string; shape?: "wide" | "tall" }

export const WORKS: Work[] = [
  { cat: "ventanas", img: "/img/ventana-panoramica.webp", alt: "Ventanal panorámico de suelo a techo", caption: "Ventanal panorámico · Ático", shape: "wide" },
  { cat: "puertas", img: "/img/puerta-diseno.webp", alt: "Puerta de entrada con vidrios decorativos", caption: "Puerta de entrada · Casa adosada", shape: "tall" },
  { cat: "ventanas", img: "/img/ventana-negra.webp", alt: "Ventana con perfil negro y barandilla", caption: "Ventana perfil negro · Piso" },
  { cat: "toldos", img: "/img/toldo.webp", alt: "Toldo de brazo extensible en terraza", caption: "Toldo brazo extensible · Terraza" },
  { cat: "mamparas", img: "/img/mampara2.webp", alt: "Ducha con mampara de vidrio", caption: "Mampara de ducha · Reforma de baño", shape: "tall" },
  { cat: "ventanas", img: "/img/instalando.webp", alt: "Instalador fijando el marco de una ventana", caption: "Montaje de ventana · En obra" },
  { cat: "puertas", img: "/img/puerta-cristal.webp", alt: "Puerta corredera de cristal", caption: "Corredera de cristal · Salón" },
  { cat: "verjas", img: "/img/verja.webp", alt: "Cancela metálica en muro de hormigón", caption: "Cancela metálica · Vivienda", shape: "wide" },
  { cat: "mamparas", img: "/img/mampara.webp", alt: "Mampara de esquina con puerta abatible", caption: "Mampara de esquina · Baño" },
  { cat: "puertas", img: "/img/puerta-metalica.webp", alt: "Puerta metálica de entrada", caption: "Puerta de seguridad · Entrada" },
  { cat: "toldos", img: "/img/toldo2.webp", alt: "Toldo gris sobre puerta de terraza", caption: "Toldo gris · Ático" },
  { cat: "ventanas", img: "/img/patio.webp", alt: "Terraza con barandilla de aluminio y vidrio", caption: "Barandilla aluminio y vidrio · Terraza" },
]

export const PROMISES = [
  { title: "Trato directo", text: "Sin comerciales ni intermediarios. Quien te da el presupuesto es quien instala." },
  { title: "Medición en casa", text: "Voy, mido y te asesoro sobre materiales, acabados y aislamiento." },
  { title: "Presupuesto cerrado", text: "Precio claro y por escrito, sin sorpresas al final." },
  { title: "Obra limpia", text: "Retiro lo viejo, dejo todo recogido y reviso cada cierre antes de irme." },
]

// Opiniones de ejemplo: se sustituirán por reseñas reales de Google.
export const REVIEWS = [
  { text: "Cambió las seis ventanas del piso en dos días. Se nota muchísimo el ruido de la calle. Muy limpio trabajando.", who: "Ana G.", job: "Ventanas" },
  { text: "Vino a medir el mismo día que llamé y el precio fue el que dijo. La mampara quedó perfecta.", who: "Javier R.", job: "Mampara" },
  { text: "Nos puso el toldo de la terraza y una reja en la cocina. Serio, puntual y muy apañado.", who: "Carmen L.", job: "Toldo y reja" },
]
