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
  | { type: "plans"; caption: string; codes: string[] }
  /** Tabla comparativa libre (en móvil se muestra como fichas). */
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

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
    slug: "branding-para-pymes-que-incluye-y-por-donde-empezar",
    title: "Branding para pymes: qué incluye y por dónde empezar",
    excerpt:
      "Qué incluye el branding de una pyme, qué es imprescindible y qué puede esperar, los 5 pasos para empezar y los errores que hacen que una marca no se recuerde.",
    category: "Branding",
    date: "2026-12-23",
    readTime: "8 min de lectura",
    variant: 2,
    content: [
      {
        type: "answer",
        text: "El branding de una pyme incluye la estrategia de marca (qué representa, para quién y por qué elegirla), la identidad verbal (nombre, mensajes y tono) y la visual (logotipo, color y tipografía), recogidas en un manual de marca. Para empezar, define a tu cliente y en qué te diferencias de la competencia antes de diseñar nada.",
      },
      "Muchas pymes piensan que el branding es cosa de grandes empresas, o que se resuelve con un logotipo. En realidad, una marca clara es lo que hace que una empresa pequeña se recuerde, transmita confianza y no tenga que competir solo por precio.",
      { type: "h2", text: "Branding no es solo un logotipo" },
      "El logotipo es la firma, pero no la marca. El branding decide qué representa tu empresa, a quién se dirige y cómo habla; el diseño traduce esas decisiones en algo visible. Por eso, una pyme con un logotipo bonito pero sin mensajes claros, o con una web que dice una cosa y unas redes que dicen otra, sigue sin tener una marca reconocible.",
      { type: "h2", text: "Qué incluye el branding de una pyme" },
      {
        type: "table",
        caption: "Qué incluye el branding de una pyme y qué es imprescindible",
        head: ["Pieza", "Qué es", "¿Imprescindible para una pyme?"],
        rows: [
          ["Estrategia de marca", "Posicionamiento, propuesta de valor, público y personalidad de la marca", "Sí: es la base de todas las decisiones"],
          ["Identidad verbal", "Nombre, mensajes clave y tono de voz", "Sí, al menos los mensajes y el tono; el naming solo si aún no tienes nombre"],
          ["Identidad visual", "Logotipo y variantes, colores, tipografías y sistema gráfico", "Sí"],
          ["Manual de marca", "Las reglas de uso de la marca, con ejemplos", "Sí, aunque sea en una versión práctica y breve"],
          ["Aplicaciones y plantillas", "Web, redes sociales, presentaciones, papelería o punto de venta", "Solo las que vayas a usar de verdad"],
        ],
      },
      { type: "h2", text: "Por dónde empezar: 5 pasos" },
      {
        type: "ul",
        items: [
          "1. Conoce a tu cliente: quién te compra, qué problema le resuelves y qué valora al elegir. Habla con clientes reales antes de suponer.",
          "2. Mira a tu competencia: cómo se presentan, qué colores y mensajes repiten y qué hueco queda libre para diferenciarte.",
          "3. Define tu propuesta de valor y tu personalidad: en una frase, por qué deberían elegirte a ti, y con qué tono lo cuentas.",
          "4. Diseña la identidad, después y no antes: logotipo, color y tipografía al servicio de lo que has decidido en los pasos anteriores.",
          "5. Aplícala igual en todas partes y sé constante: web, redes, documentos y atención al cliente. Una marca se construye con repetición.",
        ],
      },
      { type: "h2", text: "Errores habituales de branding en pymes" },
      {
        type: "ul",
        items: [
          "Empezar por el logotipo sin haber decidido qué quiere transmitir la marca.",
          "Copiar a la competencia o seguir la tendencia del momento: así es imposible diferenciarse.",
          "Cambiar la identidad cada poco tiempo, antes de que nadie la haya llegado a recordar.",
          "Que cada canal parezca una empresa distinta: colores, tipografías y tono diferentes en la web, las redes y los documentos.",
          "Tener un logotipo sin manual de uso, de modo que cada proveedor lo aplica a su manera.",
          "No pensar en digital: un logotipo que no se lee en pequeño, en la foto de perfil de una red social o en la pestaña del navegador.",
        ],
      },
      { type: "h2", text: "¿Branding desde cero o rebranding?" },
      "Si vas a lanzar tu empresa o todavía no tienes una identidad definida, toca crear la marca desde cero. Si ya tienes una, conviene revisarla cuando ya no representa lo que vendes, cuando te cuesta diferenciarte o cuando vas a renovar la web: rediseñar la web sobre una identidad que no funciona es invertir dos veces. Un rebranding no siempre significa empezar de nuevo; a menudo basta con ordenar y actualizar lo que ya tienes.",
      { type: "h2", text: "Cuánto cuesta el branding para una pyme" },
      "No hay un precio único, porque depende del alcance. Estos son los factores que más lo mueven:",
      {
        type: "ul",
        items: [
          "Si partes de cero o es un rebranding de una marca que ya existe.",
          "Si incluye naming, es decir, crear el nombre de la marca.",
          "La profundidad de la fase de estrategia: entrevistas, análisis de competencia y posicionamiento.",
          "Cuántas aplicaciones y plantillas necesitas (redes, presentaciones, papelería, punto de venta).",
          "Si el manual de marca es completo o una versión práctica.",
        ],
      },
      "En Dos Studio el branding se presupuesta a medida: empezamos con una llamada de 30 minutos y te enviamos un presupuesto cerrado, con el alcance por escrito, antes de empezar. Desconfía de los presupuestos que solo incluyen un logotipo: sin estrategia ni manual, la marca se queda a medias.",
      { type: "h2", text: "Branding y web: hazlo en el orden correcto" },
      "La web es donde más se nota tu marca, y también donde más se nota cuando no la hay. Si vas a hacer o renovar la web, define antes la marca: los textos, los colores y el estilo de las imágenes saldrán de ahí, y la web y las redes contarán la misma historia.",
      {
        type: "cta",
        text: "¿Quieres una marca que se reconozca igual en tu web, tus redes y tus documentos? Así trabajamos el branding en nuestro estudio.",
        href: "/servicios/branding",
        label: "Ver estudio de branding",
      },
    ],
    faq: [
      {
        question: "¿Una pyme necesita branding?",
        answer: "Sí. Una marca clara ayuda a una empresa pequeña a que la recuerden, a transmitir confianza y a no competir solo por precio. No hace falta un proyecto enorme: basta con una estrategia clara, una identidad coherente y unas reglas de uso.",
      },
      {
        question: "¿Qué diferencia hay entre branding y logotipo?",
        answer: "El logotipo es el símbolo o la firma de la empresa. El branding es la estrategia y el sistema completo que hay detrás: qué representa la marca, cómo habla y cómo se ve en cada canal.",
      },
      {
        question: "¿Cuánto cuesta el branding para una pyme?",
        answer: "Depende de si partes de cero o es un rebranding, de si incluye naming y de cuántas aplicaciones necesitas. En Dos Studio se presupuesta a medida y te enviamos un precio cerrado antes de empezar.",
      },
      {
        question: "¿Qué debe incluir un manual de marca?",
        answer: "El logotipo y sus variantes, los colores, las tipografías, el sistema gráfico, el tono de voz y ejemplos de aplicación en web, redes y documentos, para que cualquiera pueda usar la marca sin dudas.",
      },
    ],
  },
  {
    slug: "como-elegir-el-canal-de-adquisicion-adecuado",
    title: "Cómo elegir el canal de adquisición adecuado para tu negocio",
    seoTitle: "Cómo elegir canales de marketing digital para tu negocio",
    excerpt:
      "SEO, publicidad, redes sociales, email… No todos los canales sirven en la misma etapa. Tres preguntas para decidir por dónde empezar y cuándo sumar el siguiente.",
    category: "Estrategia",
    date: "2026-09-02",
    updated: "2026-12-21",
    readTime: "8 min de lectura",
    variant: 0,
    content: [
      {
        type: "answer",
        text: "Para elegir un canal de captación, responde tres preguntas: si tus clientes ya buscan lo que vendes, cuánto puedes esperar y si tienes clientes sin aprovechar. Si la demanda ya existe, empieza por SEO o anuncios en buscadores; si hay que despertarla, por redes sociales. Elige un canal principal y dale entre 8 y 12 semanas.",
      },
      "Uno de los errores más comunes al empezar a invertir en marketing digital es intentar estar en todos los canales a la vez. El resultado casi siempre es el mismo: presupuesto repartido, ningún canal con inversión suficiente para dar datos fiables y la sensación de que \"el marketing no funciona\".",
      { type: "h2", text: "Antes de elegir: a quién te diriges y qué necesitas conseguir" },
      "Un canal no es bueno o malo en abstracto: es bueno para un cliente concreto y un objetivo concreto. Antes de abrir ninguno, deja por escrito cuatro cosas:",
      {
        type: "ul",
        items: [
          "Tu cliente ideal: quién compra, qué problema tiene y dónde busca soluciones (Google, redes, recomendaciones).",
          "Un objetivo medible: contactos, reservas, ventas o citas al mes. \"Tener más presencia\" no se puede medir.",
          "El presupuesto y el tiempo reales: cuánto puedes invertir cada mes y si necesitas ventas este mes o puedes construir algo a medio plazo.",
          "Lo que ya funciona: de dónde llegan hoy tus clientes. A menudo hay un canal infrautilizado que rinde más que abrir uno nuevo.",
        ],
      },
      { type: "h2", text: "Las tres preguntas que deciden el canal" },
      {
        type: "ul",
        items: [
          "¿La gente ya busca lo que vendes? Si la respuesta es sí, SEO y publicidad en buscadores (SEM) capturan una demanda que ya existe y suelen ser el punto de partida más eficiente.",
          "¿Hay que despertar el interés? Si tu producto es nuevo o la categoría es poco conocida, nadie lo está buscando todavía: la publicidad y el contenido en redes sociales permiten mostrarlo a quien encaja con tu cliente ideal.",
          "¿Tienes clientes o contactos que no estás aprovechando? Si solo les vendes una vez, el email marketing suele ser el canal con mejor retorno, porque ya existe una relación de confianza.",
        ],
      },
      { type: "h2", text: "Canales de marketing digital: para qué sirve cada uno" },
      {
        type: "table",
        caption: "Comparativa de canales de marketing digital",
        head: ["Canal", "Para qué sirve", "Cuándo da resultados", "Qué cuesta"],
        rows: [
          ["Web", "Es la base de todos los canales: convierte las visitas en contactos o ventas", "Desde que se publica", "Proyecto de pago único más mantenimiento"],
          ["SEO", "Captar a quien ya busca lo que haces en Google", "Medio plazo: los primeros resultados suelen verse a partir del tercer mes", "Trabajo mensual, sin pagar por cada clic"],
          ["Publicidad en buscadores (SEM)", "Vender ya, cubrir fechas puntuales o validar si hay demanda", "Desde el primer día de campaña", "Pagas cada clic mientras la campaña está activa"],
          ["Redes sociales", "Dar a conocer la marca, generar confianza y despertar demanda", "Medio plazo en orgánico; días con publicidad", "Producción de contenido y, si hay anuncios, inversión aparte"],
          ["Email marketing", "Volver a vender a quien ya te conoce", "Rápido, si ya tienes una base de contactos", "Bajo, pero necesita contactos con permiso"],
        ],
      },
      { type: "h2", text: "La web va primero" },
      "Todos los canales acaban llevando a la misma página: tu web. Si no explica bien qué haces, no carga rápido en el móvil o no facilita contactar, cada euro invertido en SEO, anuncios o redes rinde menos. Por eso, antes de abrir canales de captación, conviene revisar que la web convierte.",
      { type: "h2", text: "Cómo empezar: un canal principal durante 8–12 semanas" },
      {
        type: "ul",
        items: [
          "Elige un canal principal según las tres preguntas anteriores.",
          "Fija un indicador que importe al negocio (contactos o ventas, no seguidores ni impresiones) y apunta el punto de partida.",
          "Asigna presupuesto y tiempo suficientes para que el canal genere datos fiables: al menos 8 a 12 semanas.",
          "Revisa los resultados cada mes y ajusta mensajes, segmentación o contenidos.",
          "Al final del periodo decide con datos: escalar, corregir o cambiar de canal.",
        ],
      },
      { type: "h2", text: "Cuándo sumar un segundo canal" },
      "Cuando el primer canal es rentable de forma estable, es el momento de añadir otro, a ser posible uno que lo complemente. Algunos ejemplos: anuncios en buscadores mientras el SEO madura; contenido en redes que alimenta una lista de email; o email para recuperar a quien llegó por SEO y no compró. Escalar lo que funciona casi siempre rinde más que repartir la apuesta desde el primer día.",
      { type: "h2", text: "Errores frecuentes al elegir canales" },
      {
        type: "ul",
        items: [
          "Abrir todos los canales a la vez con un presupuesto que no alcanza para ninguno.",
          "Medir el éxito con seguidores o \"me gusta\" en lugar de contactos y ventas.",
          "Cambiar de canal cada mes, antes de tener datos suficientes para decidir.",
          "Copiar lo que hace la competencia sin saber si a ellos les funciona.",
          "No registrar de dónde llega cada contacto, y por tanto no saber qué canal rinde.",
        ],
      },
      {
        type: "cta",
        text: "¿No tienes claro qué canal priorizar? En una sesión de consultoría estratégica analizamos tu caso y te decimos por dónde empezaríamos.",
        href: "/servicios/consultoria-estrategica",
        label: "Ver consultoría estratégica",
      },
    ],
    faq: [
      {
        question: "¿Cuál es el mejor canal de marketing digital para una pyme?",
        answer: "No hay uno mejor para todas. Si tus clientes ya buscan lo que vendes, empieza por SEO o anuncios en buscadores; si hay que dar a conocer el producto, por redes sociales; y si ya tienes clientes, por email marketing.",
      },
      {
        question: "¿Cuánto tiempo hay que probar un canal antes de decidir?",
        answer: "Entre 8 y 12 semanas como mínimo, con presupuesto suficiente y un indicador de negocio definido. Con menos tiempo los datos no son fiables y es fácil abandonar un canal que habría funcionado.",
      },
      {
        question: "¿Puedo empezar con varios canales a la vez?",
        answer: "Solo si el presupuesto permite dar a cada uno la inversión y el tiempo que necesita. Si no, es mejor un canal principal bien trabajado y sumar el segundo cuando el primero sea rentable.",
      },
      {
        question: "¿Qué canal es más barato?",
        answer: "El email marketing, si ya tienes una base de contactos con permiso. El SEO no cobra por clic pero requiere trabajo mensual y tiempo; la publicidad da resultados rápidos, pero cuesta mientras está activa.",
      },
    ],
  },
  {
    slug: "seo-vs-sem-que-conviene-segun-tu-etapa",
    title: "SEO vs. SEM: qué conviene según la etapa de tu negocio",
    seoTitle: "SEO vs. SEM: diferencias y cuál conviene a tu negocio",
    excerpt:
      "SEO y SEM compiten por el mismo espacio en Google, pero funcionan al revés. Diferencias, cuándo conviene cada uno y cómo combinarlos según la etapa de tu negocio.",
    category: "SEO",
    date: "2026-09-16",
    updated: "2026-12-21",
    readTime: "8 min de lectura",
    variant: 1,
    content: [
      {
        type: "answer",
        text: "El SEO consigue visitas desde los resultados orgánicos de Google sin pagar por clic, pero tarda meses en madurar; el SEM compra visibilidad inmediata con anuncios y desaparece cuando dejas de pagar. Conviene el SEM para vender ya o validar demanda, el SEO para reducir el coste por cliente a largo plazo, y combinarlos cuando el presupuesto lo permite.",
      },
      "SEO y SEM compiten por el mismo espacio, los resultados de búsqueda, pero funcionan de forma casi opuesta. La pregunta útil no es cuál es mejor, sino cuál resuelve lo que tu negocio necesita ahora.",
      { type: "h2", text: "Qué es el SEO y qué es el SEM" },
      "El SEO (posicionamiento orgánico) es el trabajo para que tu web aparezca en los resultados naturales de Google: contenido que responde a lo que busca tu cliente, una web técnicamente sana y autoridad, es decir, otras webs que te enlazan. No pagas por cada visita, pero requiere trabajo continuado.",
      "El SEM (publicidad en buscadores, normalmente Google Ads) consiste en pujar para que tu anuncio aparezca, marcado como patrocinado, cuando alguien busca determinadas palabras. Pagas cada clic y controlas al momento a quién, cuándo y dónde se muestra.",
      { type: "h2", text: "Diferencias entre SEO y SEM" },
      {
        type: "table",
        caption: "Diferencias entre SEO y SEM",
        head: ["", "SEO", "SEM"],
        rows: [
          ["Dónde apareces", "Resultados orgánicos", "Anuncios marcados como patrocinados"],
          ["Velocidad", "Los primeros resultados suelen verse a partir del tercer mes", "Desde el primer día de campaña"],
          ["Coste", "Trabajo mensual, sin pagar por cada clic", "Pagas cada clic mientras la campaña está activa"],
          ["Si dejas de invertir", "Las posiciones se mantienen un tiempo y se pierden poco a poco", "La visibilidad desaparece al momento"],
          ["Control", "Depende de Google y de la competencia", "Controlas mensajes, horarios, zonas y presupuesto"],
          ["Ideal para", "Demanda estable y construir un activo propio", "Lanzamientos, fechas puntuales y validar demanda"],
        ],
      },
      { type: "h2", text: "Cuándo conviene el SEM" },
      {
        type: "ul",
        items: [
          "Necesitas ventas o contactos esta semana: un lanzamiento, una promoción o una fecha comercial concreta.",
          "Quieres validar si existe demanda para un producto o servicio nuevo antes de invertir en contenido.",
          "Compites por búsquedas muy disputadas en las que tardarías mucho en posicionar de forma orgánica.",
          "Tu web todavía no tiene posiciones y necesitas tráfico mientras el SEO madura.",
        ],
      },
      { type: "h2", text: "Cuándo conviene el SEO" },
      {
        type: "ul",
        items: [
          "Tu negocio tiene cierta estabilidad y quieres reducir la dependencia de pagar por cada clic.",
          "Tus clientes buscan información antes de comprar: guías, precios, comparativas.",
          "Trabajas una zona concreta, como Barcelona, y quieres aparecer en Google Maps y en las búsquedas \"cerca de mí\".",
          "Puedes esperar unos meses a cambio de un canal que sigue trayendo visitas sin pagar por cada una.",
        ],
      },
      "El error más habitual es abandonar el SEO a los dos meses por no ver resultados, cuando suele empezar a dar señal a partir del tercer mes.",
      { type: "h2", text: "Cómo combinarlos" },
      "La combinación más sana, cuando el presupuesto lo permite, es usar el SEM para generar ventas mientras el SEO madura en segundo plano. Además, se ayudan entre sí:",
      {
        type: "ul",
        items: [
          "Las campañas de SEM muestran en días qué búsquedas generan contactos: esos datos ayudan a decidir qué contenidos trabajar en SEO.",
          "A medida que el SEO posiciona una búsqueda, puedes reducir la puja de esa palabra y mover el presupuesto a otras.",
          "Ambos llevan a las mismas páginas: si mejoras la web para que convierta, mejoran los dos canales a la vez.",
        ],
      },
      { type: "h2", text: "SEO, SEM y los buscadores con inteligencia artificial" },
      "Los resúmenes con IA de Google y los asistentes como ChatGPT responden muchas preguntas directamente y citan las páginas de donde sacan la respuesta. Para que tu web sea una de esas fuentes, importa lo mismo que en el SEO: contenido claro que responda a preguntas concretas, datos verificables y una web técnicamente sana. Los anuncios, en cambio, no hacen que una IA te cite.",
      { type: "h2", text: "Errores habituales" },
      {
        type: "ul",
        items: [
          "Esperar del SEO resultados en semanas, como si fuera publicidad.",
          "Esperar que el coste del SEM baje solo con el tiempo: sin optimización, se mantiene o sube.",
          "Mandar los anuncios a la página de inicio en lugar de a una página específica para esa búsqueda.",
          "No medir los contactos que llegan de cada canal, solo los clics.",
        ],
      },
      {
        type: "cta",
        text: "¿Quieres saber en qué posición está hoy tu web y qué búsquedas puedes ganar? La auditoría SEO es el punto de partida.",
        href: "/servicios/seo",
        label: "Ver servicio de SEO",
      },
    ],
    faq: [
      {
        question: "¿Qué es mejor, SEO o SEM?",
        answer: "Depende de la etapa del negocio. El SEM es mejor para resultados inmediatos y fechas concretas; el SEO, para reducir el coste por cliente a largo plazo. Si el presupuesto lo permite, lo ideal es combinarlos.",
      },
      {
        question: "¿Cuánto tarda el SEO en dar resultados?",
        answer: "Los primeros resultados suelen verse a partir del tercer mes, porque Google necesita tiempo para rastrear, evaluar y dar autoridad a los contenidos nuevos. Por eso el SEO se plantea como un trabajo de medio plazo.",
      },
      {
        question: "¿El SEM mejora el posicionamiento orgánico?",
        answer: "No directamente: pagar anuncios no mejora tus posiciones orgánicas. Pero los datos de las campañas indican qué búsquedas generan contactos, y eso ayuda a decidir qué trabajar en SEO.",
      },
      {
        question: "¿Se puede hacer SEM con poco presupuesto?",
        answer: "Sí, si se limita a pocas búsquedas muy concretas y a una zona geográfica. Con un presupuesto muy bajo los datos tardan en ser fiables, así que conviene concentrarlo en lugar de repartirlo.",
      },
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
      "No hace falta un sistema complejo para empezar a automatizar. Qué ordenar antes, los tres flujos con mejor retorno para arrancar y qué medir en cada uno.",
    category: "Automatización",
    date: "2026-10-01",
    updated: "2026-12-21",
    readTime: "7 min de lectura",
    variant: 0,
    content: [
      {
        type: "answer",
        text: "Para empezar con la automatización de marketing no hace falta una herramienta compleja: primero reúne tus contactos en un solo lugar y define qué quieres conseguir. Después activa tres flujos: respuesta inmediata a cada nuevo contacto, recuperación de quien mostró interés y no volvió, y bienvenida a nuevos suscriptores o clientes. Mide un mes antes de añadir más.",
      },
      "Automatización suena a un proyecto grande y técnico, pero la mayoría de los negocios obtiene la mayor parte del beneficio con unos pocos flujos bien configurados, no con un sistema de decenas de reglas.",
      { type: "h2", text: "Qué es la automatización de marketing" },
      "Es hacer que ciertos mensajes y tareas ocurran solos cuando un contacto hace algo: rellenar un formulario, suscribirse, abandonar un carrito o no responder en unos días. El objetivo no es sustituir el trato personal, sino que ningún contacto se quede sin respuesta porque alguien olvidó escribirle.",
      { type: "h2", text: "Antes de automatizar: ordena tus datos" },
      "El error más común es diseñar flujos antes de tener los contactos en orden. Antes de elegir herramienta:",
      {
        type: "ul",
        items: [
          "Reúne los contactos en un solo lugar (un CRM o, al principio, una base bien mantenida) que sea la fuente de verdad.",
          "Decide qué datos necesitas de cada contacto: de dónde llega, qué le interesa y en qué punto está (interesado, cliente, inactivo).",
          "Asegúrate de tener su consentimiento para enviarle comunicaciones y de que darse de baja sea sencillo.",
          "Define qué es un contacto cualificado para tu negocio, para que los avisos al equipo comercial tengan sentido.",
        ],
      },
      { type: "h2", text: "Los tres primeros flujos" },
      "El primero es la respuesta inmediata a un nuevo contacto. Si alguien rellena un formulario y no recibe respuesta hasta el día siguiente, parte de ese interés ya se ha perdido. Un flujo sencillo que confirme la recepción y avise al instante a tu equipo comercial suele ser la automatización con mejor retorno.",
      "El segundo es la recuperación de interés: alguien que visitó tu web, pidió información o abandonó un carrito y no volvió. Un recordatorio automático en las 24 a 48 horas siguientes recupera parte de esas oportunidades sin que nadie tenga que acordarse de escribirles.",
      "El tercero es la bienvenida: el primer mensaje que recibe alguien nada más suscribirse o convertirse en cliente. Es el momento de mayor atención que vas a tener con esa persona, así que merece un mensaje bien pensado, no uno genérico.",
      { type: "h2", text: "Qué medir en cada flujo" },
      {
        type: "ul",
        items: [
          "Respuesta a nuevos contactos: el tiempo hasta la primera respuesta y cuántos contactos pasan a una llamada o reunión.",
          "Recuperación: cuántas ventas o solicitudes se recuperan después del recordatorio.",
          "Bienvenida: la tasa de apertura y de clic, y cuántos nuevos suscriptores acaban comprando.",
          "En todos: las bajas y quejas, que avisan si el mensaje o la frecuencia no encajan.",
        ],
      },
      { type: "h2", text: "Cuándo añadir más flujos" },
      "Cuando los tres primeros funcionan y los has medido durante al menos un mes, tiene sentido sumar otros según tu negocio:",
      {
        type: "ul",
        items: [
          "Posventa: agradecer la compra, pedir una reseña o recordar la reposición.",
          "Nutrición de contactos: una secuencia de contenidos útiles para quien tarda semanas en decidir.",
          "Reactivación: un mensaje para clientes que hace tiempo que no compran.",
          "Avisos internos: tareas automáticas para el equipo cuando un contacto cumple ciertas condiciones.",
        ],
      },
      { type: "h2", text: "Errores al empezar" },
      {
        type: "ul",
        items: [
          "Comprar la herramienta antes de definir el proceso y los mensajes.",
          "Enviar mensajes genéricos que no tienen en cuenta qué hizo el contacto.",
          "Automatizar envíos a contactos que no han dado su permiso.",
          "Configurar los flujos y no volver a revisarlos.",
          "Empezar con demasiadas reglas: cuanto más complejo, más difícil saber qué funciona.",
        ],
      },
      "La recomendación es empezar por estos tres, medir su impacto real durante un mes y solo después valorar flujos más complejos. La automatización rinde cuando resuelve una fricción real, no cuando se añade por añadir.",
      {
        type: "cta",
        text: "¿Quieres que ningún contacto se enfríe esperando una respuesta? Te ayudamos a definir y montar tus primeros flujos.",
        href: "/servicios/automatizacion",
        label: "Ver servicio de automatización",
      },
    ],
    faq: [
      {
        question: "¿Qué herramienta necesito para automatizar mi marketing?",
        answer: "La que encaje con tu volumen y con lo que ya usas. Para empezar basta con un CRM o una herramienta de email con automatizaciones; lo importante es definir antes los flujos y los mensajes, no la marca del software.",
      },
      {
        question: "¿La automatización de marketing es solo para empresas grandes?",
        answer: "No. Una pyme con un formulario de contacto y una lista de clientes ya puede beneficiarse de tres flujos sencillos: respuesta inmediata, recuperación y bienvenida.",
      },
      {
        question: "¿Es legal enviar emails automáticos a mis contactos?",
        answer: "Sí, siempre que tengas su consentimiento o una relación previa que lo permita, y que cada mensaje ofrezca una forma sencilla de darse de baja. Si tienes dudas sobre tu caso, consulta con un asesor en protección de datos.",
      },
      {
        question: "¿Cuánto tarda la automatización en dar resultados?",
        answer: "Un flujo de respuesta inmediata se nota desde el primer día. Para valorar el conjunto, mide al menos un mes antes de ajustar o añadir flujos nuevos.",
      },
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
