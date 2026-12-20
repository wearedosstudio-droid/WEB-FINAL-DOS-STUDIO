import { pricingPosts } from "./blog-pricing";
import { getPlanByCode } from "./portfolio";

/** Precio de un plan del Portfolio 2026, p. ej. "890 €". */
const price = (code: string) => getPlanByCode(code)?.price ?? "";

/** Bloque de contenido de un artículo: párrafo, subtítulo, lista, llamada a la acción… */
export type ContentBlock =
  | string
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "cta"; text: string; href: string; label: string }
  /** Respuesta directa de 40–60 palabras a la pregunta del artículo (AEO). */
  | { type: "answer"; text: string }
  /** Tabla de planes leída del Portfolio 2026 por código. */
  | { type: "plans"; caption: string; codes: string[] };

export type FaqItem = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Título para buscadores, si difiere del H1. */
  seoTitle?: string;
  excerpt: string;
  category: string;
  date: string;
  /** Fecha de la última actualización importante (dateModified). */
  updated?: string;
  readTime: string;
  variant: number;
  content: ContentBlock[];
  /** Preguntas frecuentes al final del artículo (con marcado FAQPage). */
  faq?: FaqItem[];
};

export const blogPosts: BlogPost[] = [
  ...pricingPosts,
  {
    slug: "como-elegir-el-canal-de-adquisicion-adecuado",
    title: "Cómo elegir el canal de adquisición adecuado para tu negocio",
    excerpt:
      "SEO, publicidad paga, redes sociales, email... no todos los canales sirven en la misma etapa. Una forma simple de decidir por dónde empezar.",
    category: "Estrategia",
    date: "2026-09-02",
    readTime: "6 min de lectura",
    variant: 0,
    content: [
      "Uno de los errores más comunes al empezar a invertir en marketing digital es intentar estar en todos los canales a la vez. El resultado casi siempre es el mismo: presupuesto disperso, ningún canal con suficiente inversión para dar señal real, y la sensación de que \"el marketing no funciona\".",
      "Antes de elegir un canal, conviene responder tres preguntas: ¿tu producto resuelve un problema que la gente ya está buscando activamente, o hay que despertar el interés? ¿Cuánto puedes esperar para ver resultados — necesitas ventas este mes o puedes invertir en construir un activo a 6 meses? ¿Tienes ya una base de clientes que no estás aprovechando?",
      "Si la gente ya busca lo que vendes, SEO y SEM suelen ser el punto de partida más eficiente: capturan una demanda que ya existe. Si tu producto necesita ser descubierto — es nuevo, es una categoría poco conocida — la publicidad en redes sociales suele rendir mejor, porque permite mostrarlo a quien aún no lo estaba buscando.",
      "Si ya tienes clientes o una lista de contactos y no les estás vendiendo nada más allá de la compra inicial, el email marketing suele ser el canal con mejor retorno por euro invertido, simplemente porque ya existe una relación de confianza previa.",
      "La recomendación práctica: elige un canal principal, dale presupuesto y tiempo suficiente para generar datos reales (al menos 8 a 12 semanas), y solo entonces decide si sumar un segundo canal. Escalar lo que funciona casi siempre rinde más que dispersar la apuesta desde el día uno.",
    ],
  },
  {
    slug: "seo-vs-sem-que-conviene-segun-tu-etapa",
    title: "SEO vs. SEM: qué conviene según la etapa de tu negocio",
    excerpt:
      "No es una pregunta de cuál es mejor, sino de cuál resuelve lo que necesitas ahora. Una guía corta para decidir sin perder meses.",
    category: "SEO",
    date: "2026-09-16",
    readTime: "5 min de lectura",
    variant: 1,
    content: [
      "SEO y SEM compiten por el mismo espacio — los resultados de búsqueda — pero funcionan de forma casi opuesta. SEM (publicidad en buscadores) da visibilidad inmediata mientras pagas; SEO construye visibilidad que permanece, pero toma tiempo en madurar.",
      "Si necesitas ventas esta semana — un lanzamiento, una fecha comercial puntual, validar si existe demanda real para un producto nuevo — SEM es la herramienta correcta. Te da datos en días, no en meses.",
      "Si tu negocio ya tiene cierta estabilidad y quieres reducir la dependencia de pagar por cada clic a largo plazo, SEO es la inversión que tiene sentido. El problema es que mucha gente lo abandona a los dos meses porque no ve resultados inmediatos, cuando en realidad recién empieza a dar señal entre el mes 3 y el mes 6.",
      "La combinación más sana, cuando el presupuesto lo permite, es usar SEM para generar ventas mientras el trabajo de SEO madura en segundo plano. Así no dependes de un solo canal mientras construyes el que te va a dar estabilidad a futuro.",
      "Lo que no tiene sentido es invertir en SEO esperando resultados de SEM, ni invertir en SEM esperando que el gasto baje solo con el tiempo — son herramientas distintas, para momentos distintos del negocio.",
    ],
  },
  {
    slug: "que-revisar-antes-de-redisenar-tu-web",
    title: "¿Cómo saber si tu web necesita un rediseño? 8 señales y qué revisar antes",
    seoTitle: "Cómo saber si mi web necesita un rediseño: 8 señales claras",
    excerpt:
      "Las 8 señales de que tu web necesita un rediseño, cómo comprobarlas en 15 minutos y qué revisar antes de empezar para no perder el posicionamiento que ya tienes.",
    category: "Diseño web",
    date: "2026-12-20",
    readTime: "8 min de lectura",
    variant: 2,
    content: [
      "\"Nuestra web se ve anticuada\" es casi siempre el motivo que dispara un rediseño. Pero la estética suele ser el síntoma menos importante. La pregunta útil es otra: ¿tu web está ayudando a tu negocio o le está restando clientes? Estas son las señales para saberlo.",
      { type: "h2", text: "8 señales de que tu web necesita un rediseño" },
      {
        type: "ul",
        items: [
          "No genera contactos: tienes visitas, pero casi nadie llama, escribe ni rellena el formulario.",
          "Es lenta, sobre todo en el móvil: si tarda varios segundos en cargar, muchas visitas se van antes de verla.",
          "Se ve mal en el móvil: textos diminutos, botones difíciles de pulsar o contenido que se sale de la pantalla.",
          "No aparece en Google cuando te buscan: tu competencia sale y tú no, ni siquiera para tus servicios en tu ciudad.",
          "Ya no representa lo que vendes: has cambiado de servicios, de precios o de público, y la web sigue contando lo de antes.",
          "Dependes de alguien para cada cambio: actualizar un texto o una foto requiere llamar a un proveedor y esperar.",
          "Está desactualizada o es insegura: plataforma y plugins sin actualizar, avisos de seguridad o caídas.",
          "No puedes medir nada: no sabes cuántas visitas llegan, de dónde vienen ni cuántas acaban en contacto.",
        ],
      },
      "Si te reconoces en dos o tres de estas señales, probablemente no basta con retocar colores: conviene replantear la web.",
      { type: "h2", text: "Cómo comprobarlo en 15 minutos" },
      {
        type: "ul",
        items: [
          "Ábrela en tu móvil e intenta encontrar tu teléfono, tus precios o el formulario de contacto en menos de 10 segundos.",
          "Pasa tu web por PageSpeed Insights, la herramienta gratuita de Google, y mira la puntuación en móvil.",
          "Revisa en Google Search Console por qué búsquedas apareces y cuántos clics recibes.",
          "Mira en tu herramienta de analítica qué páginas reciben visitas y cuáles generan contactos.",
          "Pide a alguien que no conozca tu empresa que te explique qué haces después de ver la portada durante 5 segundos.",
        ],
      },
      { type: "h2", text: "Qué revisar antes de rediseñar" },
      "Lo primero son los datos: de dónde viene el tráfico que ya tienes y qué páginas generan más contactos, aunque se vean desactualizadas. Rediseñar sin mirar esto es arriesgarte a perder justamente lo que sí funcionaba.",
      "Lo segundo, el posicionamiento orgánico. Un rediseño que cambia URLs, estructura o contenido sin un plan de redirecciones puede borrar en días el trabajo SEO de meses o años. Es, con diferencia, el error más costoso y más común.",
      "Y lo tercero, el objetivo. \"Que se vea más profesional\" no es medible; \"aumentar los formularios completados\" o \"que las páginas de servicio aparezcan en Google\" sí lo es, y permite diseñar con criterio en lugar de por gusto.",
      { type: "h2", text: "¿Rediseño o mantenimiento?" },
      "No siempre hace falta empezar de cero. Si la web cumple su objetivo pero se ha vuelto lenta o insegura, a veces basta con actualizarla y mantenerla: actualizaciones, copias de seguridad, seguridad y pequeños cambios mensuales. Si el problema es que no genera contactos, no aparece en Google o ya no representa tu negocio, entonces sí toca rediseñar.",
      { type: "h2", text: "Cuánto cuesta rediseñar una web" },
      {
        type: "ul",
        items: [
          `Web One Page: ${price("WEB02")}, diseño personalizado, responsive, SEO básico, formulario, WhatsApp y textos legales.`,
          `Web Corporativa: ${price("WEB03")}, hasta 8 páginas con blog, SEO inicial, formularios, Analytics y optimización de velocidad.`,
          `Web Corporativa Pro: ${price("WEB04")}, hasta 15 páginas, 2 idiomas, landings por servicio, integración con CRM o newsletter y SEO por página.`,
          `Si no tienes claro el diagnóstico, la Auditoría Express (${price("AUD01")}) revisa tu web y SEO básico y te da 3 oportunidades prioritarias. Es descontable si contratas un servicio en los 60 días siguientes.`,
        ],
      },
      "Todos los precios son sin IVA y con alcance cerrado. Un rediseño bien planteado no es un proyecto de diseño: es un proyecto de negocio con una capa de diseño encima.",
      {
        type: "cta",
        text: "¿Quieres saber si tu web necesita un rediseño o basta con mejorarla? Empezamos con una llamada de 30 minutos.",
        href: "/servicios/diseno-web",
        label: "Ver diseño web en Barcelona",
      },
    ],
  },
  {
    slug: "automatizacion-de-marketing-por-donde-empezar",
    seoTitle: "Automatización de marketing: por dónde empezar",
    title: "Automatización de marketing: por dónde empezar sin complicarte",
    excerpt:
      "No hace falta un sistema complejo para empezar a automatizar. Estos son los tres flujos con mejor retorno para arrancar.",
    category: "Automatización",
    date: "2026-10-01",
    readTime: "5 min de lectura",
    variant: 0,
    content: [
      "Automatización suena a un proyecto grande y técnico, pero la mayoría de los negocios obtienen el 80% del beneficio con apenas tres flujos bien configurados, no con un sistema complejo de decenas de reglas.",
      "El primero es la respuesta inmediata a un nuevo lead. Si alguien llena un formulario y recibe respuesta recién al día siguiente, ya perdiste una parte de ese interés. Un flujo simple que confirme recepción y avise a tu equipo comercial al instante suele ser la automatización con mejor retorno de todas.",
      "El segundo es la recuperación de interés: alguien que visitó tu web, pidió información o abandonó un carrito, y no volvió. Un recordatorio automático en las 24 a 48 horas siguientes recupera una parte significativa de esas oportunidades sin que nadie tenga que acordarse manualmente de escribirles.",
      "El tercero es la bienvenida: el primer contacto automático que recibe alguien apenas se suscribe o se convierte en cliente. Es el momento de mayor atención que vas a tener con esa persona — vale la pena que esté bien pensado, no que sea un mensaje genérico.",
      "La recomendación es empezar por estos tres, medir su impacto real durante un mes, y recién después evaluar si tiene sentido sumar flujos más complejos. La automatización rinde cuando resuelve una fricción real, no cuando se añade por añadir.",
    ],
  },
];

/** Artículos del más reciente al más antiguo (por fecha de actualización o publicación). */
export const postsByDate: BlogPost[] = [...blogPosts].sort((a, b) =>
  (b.updated ?? b.date).localeCompare(a.updated ?? a.date),
);

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
