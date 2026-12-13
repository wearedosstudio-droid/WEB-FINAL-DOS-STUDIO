/**
 * Artículos de intención comercial ("cuánto cuesta…"): responden búsquedas de
 * empresas que están comparando proveedores. Los precios se leen del Portfolio
 * 2026 (lib/portfolio.ts) para que nunca queden desactualizados.
 */
import type { BlogPost } from "./blog";
import { getPlanByCode, priceSuffix } from "./portfolio";

/** "Web One Page (WEB02): 890 € pago único. Diseño personalizado…" */
function line(code: string) {
  const plan = getPlanByCode(code);
  if (!plan) throw new Error(`Plan ${code} no encontrado en el Portfolio`);
  return `${plan.name} (${plan.code}): ${plan.price} ${priceSuffix(plan)}. ${plan.description}`;
}

function price(code: string) {
  const plan = getPlanByCode(code);
  if (!plan) throw new Error(`Plan ${code} no encontrado en el Portfolio`);
  return plan.price;
}

export const pricingPosts: BlogPost[] = [
  {
    slug: "cuanto-cuesta-una-pagina-web-en-barcelona",
    title: "¿Cuánto cuesta una página web en Barcelona? Precios 2026",
    seoTitle: "Cuánto cuesta una página web en Barcelona: precios 2026",
    excerpt: `Precios reales de diseño web para empresas: desde una landing de ${price("WEB01")} hasta una tienda online. Qué incluye cada opción y qué costes no debes olvidar.`,
    category: "Diseño web",
    date: "2026-12-13",
    readTime: "7 min de lectura",
    variant: 2,
    content: [
      "\"¿Cuánto cuesta una página web?\" es una de las primeras preguntas que se hace cualquier empresa antes de contactar con una agencia, y casi nunca recibe una respuesta clara. En este artículo te damos precios concretos, los mismos que aplicamos en Dos Studio, y te explicamos qué hace que una web cueste más o menos.",
      { type: "h2", text: "Qué determina el precio de una página web" },
      "El precio de una web no depende de las horas de diseño, sino del alcance. Estos son los factores que más lo mueven:",
      {
        type: "ul",
        items: [
          "Número de páginas: no es lo mismo una sola página orientada a una acción que una web corporativa con servicios, blog y contacto.",
          "Diseño personalizado o plantilla: un diseño a medida sobre tu marca convierte mejor, pero requiere más trabajo.",
          "Idiomas: cada idioma adicional multiplica contenido, revisión y SEO.",
          "Integraciones: CRM, newsletter, facturación o sistemas de envío.",
          "Ecommerce: el tamaño del catálogo, los filtros y los métodos de pago y envío.",
          "SEO desde el inicio: una web bien estructurada para Google desde el primer día evita rehacer trabajo después.",
        ],
      },
      { type: "h2", text: "Precios de diseño web (sin IVA)" },
      "Todos nuestros proyectos web tienen alcance cerrado y pago único, así que sabes qué recibes y cuánto cuesta antes de empezar:",
      { type: "ul", items: [line("WEB01"), line("WEB02"), line("WEB03"), line("WEB04")] },
      { type: "h2", text: "¿Y cuánto cuesta una tienda online?" },
      "Una tienda online necesita más que diseño: catálogo, pasarela de pago, envíos y una estructura pensada para que cada categoría pueda posicionar en Google.",
      { type: "ul", items: [line("ECO01"), line("ECO02")] },
      { type: "h2", text: "Los costes que no debes olvidar: mantenimiento y hosting" },
      "Una web sin mantenimiento se vuelve lenta, insegura y se queda desactualizada. Por eso conviene presupuestar también una cuota mensual:",
      { type: "ul", items: [line("MNT01"), line("MNT02"), line("MNT03"), line("HST01")] },
      { type: "h2", text: "¿Qué web necesita tu empresa?" },
      {
        type: "ul",
        items: [
          `Si vas a lanzar una campaña concreta (un servicio, una promoción, un evento), una landing de campaña de ${price("WEB01")} suele ser suficiente.`,
          `Si estás empezando y necesitas presencia profesional rápida, la Web One Page (${price("WEB02")}) cubre lo esencial: diseño propio, formulario, WhatsApp y textos legales.`,
          `Si quieres captar clientes desde Google con varios servicios y un blog, la Web Corporativa (${price("WEB03")}) es el punto de partida habitual.`,
          `Si trabajas en dos idiomas o necesitas una landing por servicio e integración con tu CRM, la Web Corporativa Pro (${price("WEB04")}).`,
        ],
      },
      { type: "h2", text: "Cómo se paga y qué aporta cada parte" },
      "El pago se divide en un 50 % al inicio del proyecto y un 50 % a la entrega. Los textos, imágenes e identidad corporativa los aporta el cliente, salvo que se contrate su creación. El dominio y el hosting no están incluidos en el proyecto: se contratan aparte como servicio mensual. Y algo importante: la web, los contenidos y las cuentas son tuyos una vez abonados.",
      {
        type: "cta",
        text: "¿Quieres saber qué web encaja con tu negocio? Empezamos con una llamada de 30 minutos y te decimos por dónde empezaríamos.",
        href: "/servicios#web-ecommerce",
        label: "Ver planes de diseño web",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-el-seo-al-mes",
    title: "¿Cuánto cuesta el SEO al mes? Precios y qué incluye cada plan",
    seoTitle: "Cuánto cuesta el SEO al mes: precios y qué incluye (2026)",
    excerpt: `El posicionamiento SEO se contrata como servicio mensual. Te explicamos qué incluye, por qué requiere tiempo y cuánto cuesta: desde ${price("SEO01")} al mes.`,
    category: "SEO",
    date: "2026-12-13",
    readTime: "6 min de lectura",
    variant: 1,
    content: [
      "El SEO es la forma de que te encuentren quienes ya están buscando lo que haces, sin pagar por cada clic. Pero a diferencia de una web, que se entrega y se paga una vez, el SEO es un trabajo continuado. Por eso la pregunta correcta no es cuánto cuesta el SEO, sino cuánto cuesta al mes y qué incluye esa cuota.",
      { type: "h2", text: "Por qué el SEO se paga cada mes" },
      "Google reevalúa las páginas de forma constante, la competencia publica contenido nuevo y las búsquedas cambian. Un buen servicio SEO trabaja cada mes en tres frentes: la parte técnica de la web, el contenido y la autoridad (los enlaces que recibe tu dominio).",
      { type: "h2", text: "Qué debe incluir un servicio SEO profesional" },
      {
        type: "ul",
        items: [
          "Estudio y seguimiento de palabras clave: saber qué busca tu cliente y en qué posición apareces.",
          "SEO técnico y optimización on-page: velocidad, indexación, estructura, títulos y enlazado interno.",
          "Contenidos optimizados para buscadores: artículos y páginas que responden a búsquedas reales.",
          "Informe mensual de posiciones y tráfico, en lenguaje de negocio.",
        ],
      },
      { type: "h2", text: "Precios de SEO al mes (sin IVA)" },
      { type: "ul", items: [line("SEO01"), line("SEO02"), line("SEO03")] },
      `Si tu negocio atiende sobre todo a clientes de tu zona (por ejemplo, en Barcelona), el SEO Local es el plan más rentable para empezar: trabaja tu ficha de Google Business para aparecer en Google Maps y en las búsquedas "cerca de mí".`,
      { type: "h2", text: "Por qué los planes SEO tienen un compromiso de 6 meses" },
      "El SEO es un trabajo acumulativo: los primeros resultados suelen verse a partir del tercer mes. Comprometernos a medio plazo es la única forma honesta de trabajarlo. Desconfía de quien promete la primera posición en pocas semanas.",
      { type: "h2", text: "Por dónde empezar: la auditoría SEO" },
      `El punto de partida de cada plan es la ${line("AUD03")} Además es descontable: si en los 60 días siguientes contratas un servicio, su importe se descuenta del primer pago.`,
      { type: "h2", text: "SEO dentro de un pack" },
      "Si además necesitas redes sociales y mantenimiento web, los Packs Dos Studio combinan SEO, redes y mantenimiento en una sola cuota, con una estrategia común y un precio menor que contratarlos por separado.",
      {
        type: "cta",
        text: "¿Quieres saber en qué posición está tu web hoy y qué palabras clave puedes ganar?",
        href: "/servicios#seo",
        label: "Ver planes de SEO",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-la-gestion-de-redes-sociales",
    title: "¿Cuánto cuesta la gestión de redes sociales de una empresa?",
    seoTitle: "Precio de gestión de redes sociales para empresas (2026)",
    excerpt: `Qué incluye la gestión profesional de redes sociales y cuánto cuesta: planes desde ${price("RS01")} al mes, complementos y lo que no entra en la cuota.`,
    category: "Redes sociales",
    date: "2026-12-12",
    readTime: "5 min de lectura",
    variant: 0,
    content: [
      "Publicar en redes sin estrategia ni constancia es una de las formas más habituales de invertir tiempo sin resultados. Contratar la gestión a una agencia resuelve el problema, pero los precios y lo que incluye cada propuesta varían mucho. Aquí tienes una referencia clara.",
      { type: "h2", text: "Qué incluye una gestión de redes sociales profesional" },
      "Todos nuestros planes incluyen lo mismo en cuanto a método; lo que cambia es el número de redes y el volumen de contenido:",
      {
        type: "ul",
        items: [
          "Estrategia y calendario editorial mensual.",
          "Diseño gráfico y edición de vídeo.",
          "Copywriting y publicación.",
          "Informe mensual de resultados.",
        ],
      },
      { type: "h2", text: "Precios de gestión de redes sociales (sin IVA)" },
      { type: "ul", items: [line("RS01"), line("RS02"), line("RS03")] },
      { type: "h2", text: "Complementos que puedes añadir" },
      { type: "ul", items: [line("RS10"), line("RS11")] },
      { type: "h2", text: "Lo que no incluye la cuota" },
      "La inversión en publicidad pagada en redes no está incluida: es el presupuesto que se paga directamente a las plataformas para mostrar anuncios, y se decide aparte según tus objetivos.",
      { type: "h2", text: "Por qué hay un compromiso de 3 meses" },
      "Las redes necesitan tiempo para dar resultados: hay que probar formatos, conocer qué responde tu audiencia y ajustar. Por eso los planes tienen una permanencia mínima de 3 cuotas; después, pasan a ser mensuales.",
      { type: "h2", text: "¿Qué plan elegir?" },
      {
        type: "ul",
        items: [
          `Si quieres empezar con constancia en una sola red: Plan Starter (${price("RS01")}/mes).`,
          `Si tu público está en Instagram, TikTok y LinkedIn y necesitas vídeo: Plan Growth (${price("RS02")}/mes).`,
          `Si las redes son un canal principal de venta y necesitas gestión de comunidad incluida: Plan Premium (${price("RS03")}/mes).`,
        ],
      },
      {
        type: "cta",
        text: "Si no tienes claro por dónde empezar, una Auditoría de Redes Sociales analiza tus perfiles, tu contenido y a 3 competidores.",
        href: "/servicios#redes-sociales",
        label: "Ver planes de redes sociales",
      },
    ],
  },
];
