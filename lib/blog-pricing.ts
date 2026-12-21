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
    title: "¿Cuánto cuesta una página web en Barcelona? Precios y presupuesto 2026",
    seoTitle: "Presupuesto de página web en Barcelona: precios 2026",
    excerpt: `Presupuesto de página web en Barcelona con precios reales: desde ${price("WEB01")} una landing hasta una tienda online. Qué debe incluir un presupuesto y cómo pedirlo.`,
    category: "Diseño web",
    date: "2026-12-13",
    updated: "2026-12-21",
    readTime: "9 min de lectura",
    variant: 2,
    content: [
      {
        type: "answer",
        text: `El presupuesto de una página web profesional en Barcelona va de ${price("WEB01")} a ${price("WEB04")} sin IVA, según el alcance: ${price("WEB01")} una landing de campaña, ${price("WEB02")} una web de una página, ${price("WEB03")} una web corporativa y ${price("WEB04")} la versión Pro. Una tienda online parte de ${price("ECO01")}, y el mantenimiento va de ${price("MNT01")} a ${price("MNT03")} al mes.`,
      },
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
      { type: "plans", caption: "Precios de diseño web sin IVA, pago único", codes: ["WEB01", "WEB02", "WEB03", "WEB04"] },
      { type: "h2", text: "¿Y cuánto cuesta una tienda online?" },
      "Una tienda online necesita más que diseño: catálogo, pasarela de pago, envíos y una estructura pensada para que cada categoría pueda posicionar en Google.",
      { type: "plans", caption: "Precios de tienda online sin IVA, pago único", codes: ["ECO01", "ECO02"] },
      { type: "h2", text: "Los costes que no debes olvidar: mantenimiento y hosting" },
      "Una web sin mantenimiento se vuelve lenta, insegura y se queda desactualizada. Por eso conviene presupuestar también una cuota mensual:",
      { type: "plans", caption: "Precios de mantenimiento y hosting sin IVA, cuota mensual", codes: ["MNT01", "MNT02", "MNT03", "HST01"] },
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
      {
        type: "cta",
        text: "Compara qué incluye cada tipo de web, con qué plataformas trabajamos y cómo es el proceso.",
        href: "/servicios/diseno-web",
        label: "Ver servicio de diseño web",
      },
      { type: "h2", text: "Qué debe incluir un presupuesto de página web" },
      "Dos presupuestos con el mismo precio pueden incluir cosas muy distintas. Antes de comparar, comprueba que el tuyo deja por escrito estos puntos:",
      {
        type: "ul",
        items: [
          "Alcance cerrado: número de páginas, idiomas y funcionalidades (formularios, blog, reservas, tienda).",
          "Si el diseño es personalizado sobre tu marca o una plantilla adaptada.",
          "Si la web sale preparada para Google (estructura, títulos, velocidad) o el SEO se cobra aparte.",
          "Qué no está incluido: dominio, hosting, textos, fotografías o traducciones.",
          "Forma de pago y precio final, con o sin IVA.",
          "De quién es la web al terminar y cuándo se entregan los accesos.",
          "Qué pasa después: mantenimiento, actualizaciones y quién resuelve los fallos.",
        ],
      },
      "Si un presupuesto no responde a alguna de estas preguntas, pídelo por escrito antes de firmar: es donde suelen aparecer los costes inesperados.",
      { type: "h2", text: "Cómo pedir presupuesto de una página web" },
      "Cuanto más claro sea lo que pides, más ajustado será el presupuesto. Prepara esto antes de escribir a una agencia:",
      {
        type: "ul",
        items: [
          "El objetivo de la web: captar contactos, vender online, dar a conocer un servicio o mostrar tu trabajo.",
          "Las páginas o secciones que imaginas y, si ya tienes web, qué cambiarías de la actual.",
          "Las funcionalidades necesarias: formulario, WhatsApp, blog, reservas, área privada, tienda o varios idiomas.",
          "El material que ya tienes: logotipo, textos, fotografías y dominio.",
          "Dos o tres webs que te gusten, aunque sean de otro sector, y por qué.",
          "La fecha en la que necesitas la web y un presupuesto orientativo, si lo tienes.",
        ],
      },
      "En Dos Studio empezamos con una llamada de 30 minutos para entender el proyecto, respondemos en menos de 24 horas hábiles y te enviamos un precio cerrado con el alcance por escrito antes de empezar.",
      { type: "h2", text: "Cómo se paga y qué aporta cada parte" },
      "El pago se divide en un 50 % al inicio del proyecto y un 50 % a la entrega. Los textos, imágenes e identidad corporativa los aporta el cliente, salvo que se contrate su creación. El dominio y el hosting no están incluidos en el proyecto: se contratan aparte como servicio mensual. Y algo importante: la web, los contenidos y las cuentas son tuyos una vez abonados.",
      {
        type: "cta",
        text: "¿Quieres un presupuesto cerrado para tu web? Cuéntanos qué necesitas y te respondemos en menos de 24 horas hábiles.",
        href: "/contacto?servicio=diseno-web",
        label: "Pedir presupuesto de web",
      },
    ],
    faq: [
      {
        question: "¿Cómo pido presupuesto de una página web?",
        answer: "Escríbenos desde el formulario de contacto con el objetivo de la web, las secciones y funcionalidades que necesitas y el material que ya tienes. Empezamos con una llamada de 30 minutos y te enviamos un precio cerrado por escrito.",
      },
      {
        question: "¿El presupuesto de la web es cerrado?",
        answer: "Sí. El alcance y el precio quedan por escrito antes de empezar. Si durante el proyecto aparece algo que queda fuera de ese alcance, se presupuesta aparte antes de hacerlo.",
      },
      {
        question: "¿Los precios de diseño web incluyen IVA?",
        answer: "No. Todos los precios de Dos Studio se indican sin IVA, que se añade en la factura.",
      },
      {
        question: "¿Cómo se paga una página web?",
        answer: "Los proyectos web se pagan en dos partes: un 50 % al inicio y el 50 % restante a la entrega. Es un pago único, sin permanencia.",
      },
      {
        question: "¿El dominio y el hosting están incluidos en el precio de la web?",
        answer: `No. Se contratan aparte como servicio mensual: el hosting gestionado con dominio, certificado SSL y cuentas de correo básicas cuesta ${price("HST01")} al mes, con compromiso anual.`,
      },
      {
        question: "¿De quién es la web una vez terminada?",
        answer: "Tuya. La web, los contenidos y las cuentas son del cliente una vez abonados, y los accesos se entregan al finalizar el proyecto.",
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
    updated: "2026-12-20",
    readTime: "6 min de lectura",
    variant: 1,
    content: [
      {
        type: "answer",
        text: `El SEO profesional cuesta entre ${price("SEO01")} y ${price("SEO03")} al mes sin IVA: ${price("SEO01")} el SEO Local, ${price("SEO02")} el SEO Growth y ${price("SEO03")} el SEO Pro. Todos tienen un compromiso mínimo de 6 meses, porque los primeros resultados suelen verse a partir del tercer mes. El punto de partida es una auditoría SEO de ${price("AUD03")}.`,
      },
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
      { type: "plans", caption: "Precios de SEO sin IVA, cuota mensual", codes: ["SEO01", "SEO02", "SEO03"] },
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
    faq: [
      {
        question: "¿Cuánto tarda el SEO en dar resultados?",
        answer: "El SEO es un trabajo acumulativo: los primeros resultados suelen verse a partir del tercer mes. Desconfía de quien promete la primera posición en pocas semanas.",
      },
      {
        question: "¿Hay permanencia en los planes de SEO?",
        answer: "Sí, una permanencia mínima de 6 cuotas. Después el servicio pasa a ser mensual y la baja se comunica con 30 días de antelación.",
      },
      {
        question: "¿Se descuenta la auditoría SEO si después contrato un plan?",
        answer: `Sí. Si en los 60 días siguientes contratas un servicio de Dos Studio, el importe de la auditoría (${price("AUD03")}) se descuenta del primer pago.`,
      },
      {
        question: "¿Qué plan de SEO conviene a un negocio local?",
        answer: `El SEO Local (${price("SEO01")} al mes): trabaja la ficha de Google Business de una ubicación, hasta 10 palabras clave, la optimización de 5 páginas y 1 artículo al mes.`,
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
    updated: "2026-12-20",
    readTime: "5 min de lectura",
    variant: 0,
    content: [
      {
        type: "answer",
        text: `La gestión de redes sociales de una empresa cuesta entre ${price("RS01")} y ${price("RS03")} al mes sin IVA, según el número de redes y el volumen de contenido: ${price("RS01")} el Plan Starter, ${price("RS02")} el Growth y ${price("RS03")} el Premium. Tienen una permanencia mínima de 3 meses y la inversión en publicidad se paga aparte.`,
      },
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
      { type: "plans", caption: "Precios de gestión de redes sociales sin IVA, cuota mensual", codes: ["RS01", "RS02", "RS03"] },
      { type: "h2", text: "Complementos que puedes añadir" },
      { type: "plans", caption: "Complementos de redes sociales sin IVA, cuota mensual", codes: ["RS10", "RS11"] },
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
    faq: [
      {
        question: "¿La publicidad en redes está incluida en la cuota?",
        answer: "No. La inversión en anuncios se paga directamente a las plataformas y se decide aparte, según tus objetivos.",
      },
      {
        question: "¿Hay permanencia en la gestión de redes sociales?",
        answer: "Sí, una permanencia mínima de 3 cuotas, porque las redes necesitan tiempo para dar resultados. Después los planes pasan a ser mensuales.",
      },
      {
        question: "¿Cuántas publicaciones incluye cada plan?",
        answer: `Starter: 1 red y 8 publicaciones al mes (2 en vídeo). Growth: Instagram, TikTok y LinkedIn con 12 publicaciones y 4 vídeos al mes, más stories. Premium: hasta 4 redes con 16 publicaciones y 8 vídeos al mes.`,
      },
      {
        question: "¿Está incluida la gestión de comunidad?",
        answer: `En el Plan Premium sí. En los demás planes se puede añadir como complemento por ${price("RS10")} al mes.`,
      },
    ],
  },
];
