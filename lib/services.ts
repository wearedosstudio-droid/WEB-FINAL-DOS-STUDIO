import { getPlanByCode } from "./portfolio";

/** Precio de un plan del Portfolio 2026, p. ej. "590 €". */
const price = (code: string) => getPlanByCode(code)?.price ?? "";

/** Sección de contenido tipo guía en la página de un servicio (temas que cubre la competencia). */
export type GuideSection = {
  title: string;
  intro?: string;
  /** "cards": rejilla de tarjetas; "steps": pasos numerados en orden. */
  variant?: "cards" | "steps";
  items: { title: string; text: string }[];
  note?: string;
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  /** Texto de la sección "<servicio> en Barcelona" (SEO local, sin datos inventados). */
  local: string[];
  /** Titular propio cuando la búsqueda principal no es el nombre del servicio (p. ej. "Estudio de branding"). */
  heading?: string;
  guide?: GuideSection[];
  steps: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "gestion-redes-sociales",
    title: "Gestión de redes sociales",
    tagline: "Comunidad activa, contenido con criterio y una marca reconocible en cada feed.",
    summary:
      "Calendarios editoriales, comunidad activa y contenido nativo por plataforma, pensado para generar conversación real, no solo alcance.",
    description:
      "Gestionamos tus redes como un canal de negocio, no como un escaparate. Cada pieza responde a un objetivo del mes — reconocimiento, consideración o conversión — y se adapta al lenguaje real de cada plataforma en lugar de repetir el mismo contenido en todas.",
    deliverables: [
      "Estrategia y calendario editorial mensual alineado a objetivos de negocio",
      "Diseño gráfico y edición de vídeo nativo por plataforma (Instagram, TikTok, LinkedIn)",
      "Copywriting y publicación",
      "Informe mensual de resultados",
      "Gestión de comunidad incluida en el Plan Premium y como complemento en Starter y Growth",
    ],
    idealFor:
      "Marcas que ya tienen presencia en redes pero necesitan constancia, dirección creativa y una lectura clara de qué está funcionando.",
    local: [
      "Gestionamos las redes sociales de empresas de Barcelona y su área metropolitana como un canal de negocio: cada publicación responde a un objetivo del mes y se adapta al lenguaje real de cada plataforma, ya sea Instagram, TikTok o LinkedIn.",
      "Trabajas directamente con los dos socios del estudio, sin intermediarios. Eso significa que quien planifica tu calendario es quien conoce tu negocio, y que los ajustes se hacen en días, no en semanas.",
      "Si tu empresa está fuera de Barcelona también podemos ayudarte: la estrategia, la publicación y los informes se gestionan en remoto.",
    ],
    guide: [
      {
        "title": "Qué red social necesita tu empresa",
        "intro": "No hace falta estar en todas. Lo importante es estar bien donde está tu cliente: por eso el Plan Starter trabaja una sola red, el Growth Instagram, TikTok y LinkedIn, y el Premium hasta cuatro.",
        "variant": "cards",
        "items": [
          {
            "title": "Instagram",
            "text": "La red más visual: encaja con restauración, comercio, belleza, hostelería y servicios locales. Reels, carruseles e historias para mostrar producto y día a día."
          },
          {
            "title": "TikTok",
            "text": "Vídeo corto y descubrimiento: permite llegar a gente que aún no te conoce. Exige constancia y formatos nativos, no anuncios reciclados."
          },
          {
            "title": "LinkedIn",
            "text": "La red B2B: servicios profesionales, empresas que venden a otras empresas, captación de talento y marca personal de los fundadores."
          },
          {
            "title": "Facebook",
            "text": "Público más adulto y comunidades locales. Hoy rinde sobre todo como soporte de publicidad, más que como canal orgánico principal."
          }
        ]
      },
      {
        "title": "Por qué muchas redes de empresa no venden",
        "intro": "Casi nunca es un problema de la red social, sino de cómo se trabaja.",
        "variant": "cards",
        "items": [
          {
            "title": "Publicar sin estrategia ni constancia",
            "text": "Cada publicación debe responder a un objetivo del mes y seguir un calendario. Sin eso, las redes se convierten en un escaparate que nadie mira."
          },
          {
            "title": "Una imagen de marca inconsistente",
            "text": "Si cada pieza parece de una marca distinta, no se recuerda ninguna. El diseño y el tono tienen que ser reconocibles en todo el feed."
          },
          {
            "title": "Falta de tiempo para crear contenido",
            "text": "Las redes se abandonan cuando dependen del rato libre de alguien del equipo. Por eso nos ocupamos de la estrategia, el diseño, el vídeo y la publicación."
          },
          {
            "title": "No saber si las redes traen clientes",
            "text": "Los seguidores no pagan facturas. El informe mensual se lee en clave de negocio: qué contenidos generan contactos y cuáles no."
          }
        ]
      },
      {
        "title": "Cómo es un mes de trabajo",
        "intro": "Todos los planes siguen el mismo ciclo mensual; lo que cambia es el número de redes y el volumen de contenido.",
        "variant": "steps",
        "items": [
          {
            "title": "Estrategia y calendario editorial",
            "text": "Fijamos el objetivo del mes y planificamos qué se publica, en qué red y con qué formato."
          },
          {
            "title": "Diseño y edición de vídeo",
            "text": "Producimos las piezas gráficas y los vídeos adaptados al lenguaje de cada plataforma."
          },
          {
            "title": "Copywriting y publicación",
            "text": "Redactamos los textos y publicamos según el calendario. Con gestión de comunidad, respondemos comentarios y mensajes en horario laboral."
          },
          {
            "title": "Informe mensual de resultados",
            "text": "Revisamos qué ha funcionado y ajustamos el calendario del mes siguiente."
          }
        ]
      },
      {
        "title": "Reels y TikTok: vídeo con un objetivo",
        "intro": "El vídeo corto es el formato que más alcance consigue hoy, pero solo funciona si está pensado para la plataforma.",
        "variant": "cards",
        "items": [
          {
            "title": "Gancho en los primeros segundos",
            "text": "Cada vídeo empieza por lo que hace que alguien deje de deslizar: una pregunta, un resultado o un problema reconocible."
          },
          {
            "title": "Formato nativo",
            "text": "Vertical, con subtítulos y con el ritmo de cada red. No reutilizamos el mismo vídeo en todas sin adaptarlo."
          },
          {
            "title": "Llamada a la acción",
            "text": "Cada pieza termina con un siguiente paso claro: escribir, reservar, visitar la web o guardar el contenido."
          }
        ],
        "note": "Los planes incluyen vídeo cada mes (2, 4 u 8 según el plan). Si necesitas contenido propio grabado en tus instalaciones, la jornada de producción mensual (RS11) se añade como complemento."
      },
      {
        "title": "Community manager interno, freelance o agencia",
        "intro": "Las tres opciones pueden funcionar; depende de tu volumen, tu presupuesto y de cuánto quieras implicarte.",
        "variant": "cards",
        "items": [
          {
            "title": "Community manager interno",
            "text": "Conoce el negocio a fondo y está siempre disponible, pero supone un salario fijo y depende de una sola persona para estrategia, diseño, vídeo y análisis."
          },
          {
            "title": "Freelance",
            "text": "Flexible y cercano. Funciona bien para volúmenes pequeños, aunque suele cubrir solo una parte del trabajo y su disponibilidad es limitada."
          },
          {
            "title": "Agencia",
            "text": "Reúne estrategia, diseño, vídeo y medición en un mismo equipo. En Dos Studio hablas directamente con los dos socios que ejecutan tu cuenta, con precio y alcance cerrados."
          }
        ]
      }
    ],
    steps: [
      { title: "Auditoría de canales", description: "Revisamos tu historial, tu competencia directa y qué formatos ya funcionan con tu audiencia." },
      { title: "Línea editorial", description: "Definimos pilares de contenido, tono de voz y una cadencia de publicación sostenible." },
      { title: "Producción y gestión", description: "Ejecutamos el calendario, gestionamos la comunidad y ajustamos según el desempeño semanal." },
    ],
    faq: [
      { question: "¿Cuántas publicaciones incluye cada plan?", answer: "Depende del plan: Starter incluye 8 publicaciones al mes en 1 red social (2 de ellas en vídeo); Growth, 12 publicaciones y 4 vídeos al mes en Instagram, TikTok y LinkedIn, más stories; y Premium, 16 publicaciones y 8 vídeos al mes en hasta 4 redes." },
      { question: "¿Quién graba las fotos y los vídeos?", answer: "Todos los planes incluyen diseño gráfico y edición de vídeo. Si quieres contenido propio grabado en tus instalaciones, puedes añadir la jornada de producción mensual: media jornada de foto y vídeo para generar contenido de tu marca." },
      { question: "¿Respondéis los comentarios y mensajes?", answer: "Sí: la gestión de comunidad está incluida en el Plan Premium y se puede añadir como complemento a Starter y Growth. Respondemos comentarios y mensajes directos en horario laboral." },
      { question: "¿Me quedo con las cuentas si dejamos de trabajar juntos?", answer: "Sí. Las cuentas y los contenidos son del cliente una vez abonados, y los accesos se entregan al finalizar." },
      { question: "¿Gestionan también la publicidad dentro de redes?", answer: "La inversión en publicidad pagada en redes no está incluida en los planes de gestión. La campaña se trabaja como servicio de publicidad digital y se coordina con el mismo calendario si contratas ambos." },
    ],
  },
  {
    slug: "diseno-web",
    title: "Diseño web",
    tagline: "Estudio de diseño web en Barcelona: sitios rápidos, medibles y construidos para convertir, no solo para verse bien.",
    summary:
      "Estudio de diseño web en Barcelona: webs y tiendas online rápidas, medibles y fáciles de mantener, con presupuesto cerrado antes de empezar.",
    description:
      "Diseñamos y desarrollamos sitios web con una arquitectura pensada desde el primer día para SEO, velocidad de carga y conversión. Nada de plantillas genéricas: cada sección responde a cómo navega y decide tu cliente real.",
    deliverables: [
      "Arquitectura de sitio y mapa de páginas orientado a conversión",
      "Diseño UI a medida sobre tu sistema de marca",
      "Desarrollo con estándares actuales de rendimiento y accesibilidad",
      "Integración de formularios, CRM y herramientas de analítica",
      "Capacitación para que tu equipo edite contenido sin depender de nosotros",
    ],
    idealFor:
      "Negocios que necesitan un sitio nuevo, o que están perdiendo leads por un sitio lento, desactualizado o difícil de mantener.",
    local: [
      "Somos un estudio de diseño web en Barcelona: diseñamos y desarrollamos páginas web para empresas que necesitan algo más que una web bonita: una web rápida, preparada para Google desde el primer día y pensada para convertir visitas en contactos o ventas.",
      "Cada proyecto tiene alcance cerrado y precio publicado, desde una landing de campaña hasta una tienda online. Sabes qué recibes y cuánto cuesta antes de empezar, y al terminar la web, los contenidos y los accesos son tuyos.",
      "Trabajamos con negocios de toda el área metropolitana de Barcelona y, en remoto, con empresas del resto de España.",
    ],
    guide: [
      {
        title: "Qué tipo de web necesita tu empresa",
        intro: "No todas las empresas necesitan lo mismo. Estos son los cuatro tipos de proyecto que hacemos, con precio cerrado y pago único.",
        variant: "cards",
        items: [
          { title: `Landing de campaña · ${price("WEB01")}`, text: "Una sola página orientada a una acción concreta: lanzar un servicio, una promoción o un evento. Formulario, WhatsApp y medición de conversiones." },
          { title: `Web One Page · ${price("WEB02")}`, text: "Presencia profesional rápida en una página: diseño personalizado, responsive, SEO básico, formulario, WhatsApp y textos legales." },
          { title: `Web corporativa · desde ${price("WEB03")}`, text: "Para captar clientes desde Google: hasta 8 páginas con blog y SEO inicial, o hasta 15 páginas en 2 idiomas con landings por servicio en la versión Pro." },
          { title: `Tienda online · desde ${price("ECO01")}`, text: "Shopify o WooCommerce con métodos de pago, envíos y SEO inicial; la versión Pro admite hasta 300 productos, filtros, 2 idiomas e integraciones." },
        ],
      },
      {
        title: "Por qué una web no genera contactos",
        intro: "Una web puede ser bonita y no traer ni un cliente. Estos son los motivos más habituales.",
        variant: "cards",
        items: [
          { title: "Nadie la encuentra", text: "Si la web no está pensada para Google desde el principio, no aparece cuando tus clientes buscan lo que haces. Por eso cada proyecto incluye SEO desde el inicio." },
          { title: "No guía a una acción", text: "Cada página tiene que llevar a un siguiente paso claro: llamar, escribir por WhatsApp o rellenar un formulario. Sin eso, la visita se va." },
          { title: "Es lenta o falla en el móvil", text: "La mayoría de visitas llegan desde el móvil. Una web lenta o que se ve mal en pantallas pequeñas pierde contactos antes de que lean nada." },
          { title: "Se degrada con el tiempo", text: "Sin actualizaciones ni copias de seguridad, una web se vuelve lenta e insegura. Por eso ofrecemos mantenimiento con cuota mensual." },
        ],
      },
      {
        title: "Qué debe incluir un presupuesto de diseño web",
        intro: "Para comparar presupuestos de verdad, comprueba que todos responden a estas preguntas. En los nuestros están todas por escrito.",
        variant: "cards",
        items: [
          { title: "Alcance cerrado", text: "Cuántas páginas, cuántos idiomas y qué funcionalidades incluye. Lo que quede fuera se presupuesta antes de empezar." },
          { title: "Diseño personalizado o plantilla", text: "Si el diseño se hace a medida sobre tu marca o se adapta una plantilla genérica. Cambia el resultado y el precio." },
          { title: "SEO y velocidad", text: "Si la web sale preparada para Google (estructura, títulos, velocidad) o eso se cobra aparte más adelante." },
          { title: "Qué no está incluido", text: "Dominio, hosting, textos e imágenes. En nuestros proyectos el dominio y el hosting se contratan aparte, y los textos e imágenes los aporta el cliente salvo que se contrate su creación." },
          { title: "Forma de pago", text: "Cuándo se paga y cuánto. Nosotros trabajamos con un 50 % al inicio y un 50 % a la entrega." },
          { title: "De quién es la web", text: "Que la web, los contenidos y las cuentas sean tuyos al terminar, con todos los accesos. En Dos Studio lo son una vez abonados." },
        ],
      },
      {
        title: "Con qué plataforma trabajamos",
        intro: "La plataforma se elige según lo que necesita el proyecto y quién va a mantenerlo, no por costumbre.",
        variant: "cards",
        items: [
          { title: "Webs corporativas a medida", text: "Desarrollo con Next.js y React: webs muy rápidas, seguras y fáciles de mantener, con la estructura pensada para SEO desde el primer día." },
          { title: "Shopify", text: "Para tiendas que quieren una plataforma estable y sencilla de gestionar, con pagos y envíos integrados." },
          { title: "WooCommerce", text: "Para tiendas que necesitan más flexibilidad o integrarse con herramientas existentes sobre WordPress." },
        ],
      },
      {
        title: "Agencia o diseñador web freelance",
        intro: "Las dos opciones pueden funcionar. La diferencia está en lo que necesitas después del lanzamiento.",
        variant: "cards",
        items: [
          { title: "Diseñador freelance", text: "Cercano y normalmente más económico. Encaja en proyectos pequeños, aunque suele cubrir solo diseño o desarrollo y su disponibilidad es limitada." },
          { title: "Agencia grande", text: "Equipo amplio y procesos definidos, pero con más capas entre tú y quien hace el trabajo, y presupuestos más altos." },
          { title: "Un estudio como Dos Studio", text: "Estrategia, diseño, desarrollo y SEO en un mismo equipo pequeño. Hablas directamente con los dos socios que hacen tu web, con precio cerrado." },
        ],
      },
    ],
    steps: [
      { title: "Descubrimiento", description: "Entendemos tu producto, tu proceso de venta y qué debe lograr el sitio en los primeros 3 meses." },
      { title: "Diseño y prototipo", description: "Diseñamos cada página clave y la validamos contigo antes de escribir una sola línea de código." },
      { title: "Desarrollo y lanzamiento", description: "Construimos, probamos en distintos dispositivos y publicamos con métricas ya conectadas." },
    ],
    faq: [
      { question: "¿Qué tecnología usan para desarrollar?", answer: "Trabajamos principalmente con Next.js y React por su rendimiento y facilidad de mantenimiento, adaptando la elección si tu proyecto lo requiere." },
      { question: "¿Puedo editar el contenido yo mismo después?", answer: "Sí. Entregamos capacitación y, según el proyecto, un panel de edición de contenido para que no dependas de nosotros para cambios simples." },
      { question: "¿Cuánto tarda un proyecto típico?", answer: "Un sitio corporativo de alcance medio suele tomar entre 4 y 8 semanas desde el descubrimiento hasta el lanzamiento." },
      { question: "¿El dominio y el hosting están incluidos?", answer: `No están incluidos en el proyecto web. Se contratan aparte con el servicio de hosting gestionado y dominio (${price("HST01")}/mes), que incluye alojamiento, certificado SSL, dominio y cuentas de correo básicas.` },
      { question: "¿Quién aporta los textos y las imágenes?", answer: "Los textos, las imágenes y la identidad corporativa los aporta el cliente, salvo que se contrate su creación." },
      { question: "¿Cómo pido presupuesto de una página web?", answer: "Escríbenos desde el formulario de contacto con el objetivo de la web, las secciones y funcionalidades que necesitas y el material que ya tienes. Empezamos con una llamada de 30 minutos, respondemos en menos de 24 horas hábiles y te enviamos un presupuesto cerrado por escrito." },
      { question: "¿Cómo se paga una web?", answer: "Los proyectos web se pagan un 50 % al inicio y un 50 % a la entrega. El precio es cerrado y sin IVA." },
      { question: "¿Hacéis mantenimiento después de entregar la web?", answer: `Sí, con cuota mensual: Mantenimiento Esencial (${price("MNT01")}/mes), Pro (${price("MNT02")}/mes) o Ecommerce (${price("MNT03")}/mes), con actualizaciones, copias de seguridad, seguridad y horas de cambios incluidas.` },
      { question: "¿La web será mía?", answer: "Sí. La web, los contenidos y las cuentas son del cliente una vez abonados, y los accesos se entregan al finalizar el proyecto." },
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    heading: "Estudio de branding",
    tagline: "Servicios de branding y diseño estratégico para que tu marca se reconozca igual en un post, un empaque o una factura.",
    summary:
      "Estudio de branding y diseño estratégico en Barcelona: naming, identidad visual, tono de voz y manual de marca, con un sistema que se sostiene en cada punto de contacto.",
    description:
      "Construimos marcas que no dependen de quién esté diseñando ese día. Definimos un sistema — visual y verbal — lo suficientemente claro como para que cualquier persona de tu equipo pueda aplicarlo con criterio.",
    deliverables: [
      "Estrategia de marca: propósito, posicionamiento y arquetipo",
      "Identidad visual (logotipo, paleta, tipografía, sistema gráfico)",
      "Tono de voz y guía de comunicación",
      "Manual de marca aplicado a redes, papelería y punto de venta",
      "Plantillas listas para uso interno de tu equipo",
    ],
    idealFor:
      "Marcas naciendo desde cero, o negocios en crecimiento cuya identidad actual ya no representa lo que realmente venden.",
    local: [
      "Somos un estudio de branding (branding studio) en Barcelona: creamos y ordenamos la identidad de marca de empresas que necesitan verse igual de profesionales en su web, sus redes y cualquier pieza impresa.",
      "Empezamos por la estrategia (posicionamiento, competencia y tono de voz) antes de diseñar nada, y entregamos un sistema de marca con lineamientos claros para que tu equipo pueda aplicarlo sin depender de nosotros.",
      "El branding se presupuesta a medida y se coordina con el resto del ecosistema digital: una marca bien definida es la base de una buena web y de unas redes reconocibles.",
    ],
    guide: [
      {
        title: "Cómo trabaja un estudio de branding",
        intro: "Un proyecto de branding no empieza por el logotipo. Así trabajamos cada marca en nuestro estudio, y esto es lo que recibes en cada fase.",
        variant: "steps",
        items: [
          { title: "Diagnóstico y estrategia", text: "Entrevistas con tu equipo, análisis de tu competencia y definición del posicionamiento y la personalidad de la marca. Recibes el documento de estrategia que guía todo el diseño." },
          { title: "Concepto creativo", text: "Traducimos la estrategia en una idea visual y verbal, y te la presentamos aplicada a usos reales (web, redes, papelería) para decidir con contexto, no sobre un logotipo aislado." },
          { title: "Sistema de identidad", text: "Desarrollamos el logotipo y sus variantes, la paleta de color, las tipografías, el sistema gráfico y el tono de voz." },
          { title: "Manual y aplicaciones", text: "Entregamos el manual de marca, las plantillas para el día a día y todos los archivos editables, para que tu equipo aplique la marca sin depender de nosotros." },
        ],
      },
      {
        title: "Qué incluyen nuestros servicios de branding",
        intro: "Un proyecto de branding no es solo un logotipo: es un sistema completo que tu equipo puede aplicar con criterio. Cada proyecto se presupuesta según las piezas que necesitas.",
        variant: "cards",
        items: [
          { title: "Estrategia de marca", text: "Propósito, posicionamiento y personalidad, a partir de entrevistas y del análisis de tu competencia. Es la base de todas las decisiones de diseño." },
          { title: "Naming", text: "Si todavía no tienes nombre, lo trabajamos dentro de la fase de estrategia como parte separada del proyecto." },
          { title: "Identidad visual", text: "Logotipo, paleta de color, tipografías y sistema gráfico, con variaciones pensadas para cada uso real." },
          { title: "Tono de voz", text: "Cómo habla tu marca: palabras, estilo y mensajes clave para que la web, las redes y los correos suenen igual." },
          { title: "Manual de marca", text: "Las reglas de uso de todo el sistema, explicadas con ejemplos para que cualquiera de tu equipo pueda aplicarlo." },
          { title: "Aplicaciones y plantillas", text: "La marca aplicada a redes, papelería y punto de venta, con plantillas listas para el uso diario." },
        ],
      },
      {
        title: "Branding, identidad corporativa y logotipo: no son lo mismo",
        intro: "Se usan como sinónimos, pero cada uno es una capa distinta de tu marca.",
        variant: "cards",
        items: [
          { title: "Logotipo", text: "El símbolo o la firma que identifica a tu empresa. Es una pieza importante, pero por sí solo no construye una marca." },
          { title: "Identidad corporativa", text: "El sistema visual y verbal completo: logotipo, colores, tipografías, imágenes y tono. Es lo que hace que tu marca se reconozca." },
          { title: "Branding", text: "La estrategia que da sentido a todo lo anterior: qué representa tu marca, para quién y por qué deberían elegirte a ti." },
        ],
      },
      {
        title: "Cuándo necesitas un rebranding",
        intro: "No hace falta empezar de cero cada pocos años. Pero hay señales claras de que tu marca se ha quedado atrás.",
        variant: "cards",
        items: [
          { title: "Ya no representa lo que vendes", text: "Tu empresa ha crecido, ha cambiado de servicios o de público, y la marca sigue contando la historia de hace años." },
          { title: "Cada canal parece una marca distinta", text: "La web, las redes y los documentos usan colores, tipografías y mensajes diferentes, y nadie recuerda ninguno." },
          { title: "Te cuesta diferenciarte", text: "Tu nombre o tu logotipo se parecen demasiado a los de tu competencia, o son tan genéricos que no se recuerdan." },
          { title: "Vas a renovar la web", text: "Es el mejor momento para revisar la marca: rediseñar la web sobre una identidad que ya no funciona es invertir dos veces." },
        ],
      },
      {
        title: "Qué incluye un manual de marca",
        intro: "El manual es lo que hace que la marca siga siendo coherente cuando ya no estamos en el proyecto.",
        variant: "cards",
        items: [
          { title: "Logotipo y variantes", text: "Versiones horizontal, vertical y símbolo, áreas de respeto, tamaños mínimos y usos incorrectos." },
          { title: "Color", text: "Paleta principal y secundaria con sus códigos para pantalla e impresión." },
          { title: "Tipografía", text: "Familias tipográficas, jerarquías de títulos y textos, y alternativas para web y documentos." },
          { title: "Sistema gráfico", text: "Formas, iconos, estilo de imagen y recursos que hacen reconocible la marca más allá del logotipo." },
          { title: "Tono de voz", text: "Cómo escribe tu marca, con ejemplos de lo que sí y lo que no." },
          { title: "Ejemplos de aplicación", text: "Redes sociales, papelería, presentaciones y punto de venta, para aplicar la marca sin dudas." },
        ],
      },
      {
        title: "Cómo elegir un estudio de branding",
        intro: "Antes de pedir presupuestos, comprueba estos cuatro puntos.",
        variant: "cards",
        items: [
          { title: "Que empiece por la estrategia", text: "Si la primera propuesta son bocetos de logotipo, falta la base. El diseño estratégico parte de entender tu negocio y tu competencia." },
          { title: "Que entregue un sistema, no solo un logo", text: "Pregunta qué recibes al terminar: identidad completa, manual de marca y plantillas para el uso diario." },
          { title: "Que los archivos sean tuyos", text: "Logotipo en formatos vectoriales y de imagen, archivos editables y el manual completo, sin depender del estudio para cada uso." },
          { title: "Que piense en digital", text: "Tu marca vive sobre todo en la web y en redes. En Dos Studio la diseñamos junto al resto de tu ecosistema digital, con el mismo equipo." },
        ],
      },
    ],
    steps: [
      { title: "Estrategia", description: "Entrevistas, análisis de competencia y definición de posicionamiento antes de diseñar nada." },
      { title: "Sistema de marca", description: "Construimos la identidad visual y verbal completa, con variaciones para cada uso real." },
      { title: "Manual y aplicación", description: "Entregamos lineamientos claros y aplicamos el sistema en tus canales principales." },
    ],
    faq: [
      { question: "¿Qué hace un estudio de branding?", answer: "Define la estrategia de una marca (qué representa, para quién y por qué elegirla) y la traduce en un sistema de identidad completo: logotipo, color, tipografía, tono de voz y manual de uso. Un estudio de branding no entrega solo un logo, sino las reglas para que la marca se reconozca en cualquier canal." },
      { question: "¿Cuánto cuesta un proyecto de branding?", answer: "Se presupuesta a medida, según si partes de cero o es un rebranding, si incluye naming y cuántas aplicaciones y plantillas necesitas. Empezamos con una llamada de 30 minutos y te enviamos un presupuesto cerrado antes de empezar." },
      { question: "¿El proceso incluye el naming de la marca?", answer: "Sí, si todavía no tienes nombre definido podemos trabajarlo dentro de la fase de estrategia, como parte separada del proyecto." },
      { question: "¿Entregan los archivos editables?", answer: "Sí, recibes el logotipo en todos los formatos necesarios (vectorial y raster) junto con el manual de marca completo." },
      { question: "¿Pueden rediseñar una marca que ya existe?", answer: "Sí, trabajamos tanto identidades desde cero como rebrandings de marcas que necesitan evolucionar sin perder lo que ya las identifica." },
      { question: "¿Qué es el branding y por qué importa a mi empresa?", answer: "El branding es la estrategia que define qué representa tu marca, para quién y por qué deberían elegirte. Una marca clara hace que tu web, tus redes y tu comunicación se reconozcan y transmitan confianza." },
      { question: "¿Qué diferencia hay entre branding e identidad corporativa?", answer: "La identidad corporativa es el sistema visual y verbal (logotipo, colores, tipografías, tono). El branding es la estrategia que hay detrás y que da sentido a ese sistema." },
      { question: "¿Trabajáis con marcas fuera de Barcelona?", answer: "Sí. Nuestro estudio está en Barcelona, pero trabajamos en remoto con empresas del resto de España." },
      { question: "¿La marca y los archivos son míos?", answer: "Sí. Los contenidos y archivos del proyecto son del cliente una vez abonado, y se entregan todos al finalizar." },
    ],
  },
  {
    slug: "publicidad-digital",
    title: "Publicidad digital",
    tagline: "Presupuesto invertido con un objetivo de costo por resultado, no solo de alcance.",
    summary:
      "Meta, Google y TikTok Ads gestionados con foco en costo por resultado, con pruebas creativas continuas y optimización semanal.",
    description:
      "Gestionamos tu inversión publicitaria como una cuenta de resultados: cada campaña tiene una meta de costo por lead o por venta, y se apaga o escala según cumpla o no ese número, no según intuición.",
    deliverables: [
      "Estructura de cuentas y campañas en Meta Ads, Google Ads y/o TikTok Ads",
      "Pruebas A/B continuas de creatividades y públicos",
      "Optimización semanal de presupuesto según costo por resultado",
      "Configuración de tracking y atribución de conversiones",
      "Reporte quincenal con lectura de negocio, no solo métricas de plataforma",
    ],
    idealFor:
      "Marcas que ya venden en digital y necesitan que la inversión publicitaria sea predecible y rentable, no una caja negra.",
    local: [
      "Gestionamos campañas de publicidad digital para empresas de Barcelona con un objetivo de coste por resultado, no solo de alcance: tracking bien configurado, pruebas creativas y optimización semanal.",
      "La inversión en anuncios se paga directamente a las plataformas y se decide contigo según tus objetivos; nosotros nos ocupamos de la estrategia, la configuración y la optimización.",
      "La publicidad rinde más cuando la web convierte y el mensaje es coherente con tus redes, por eso la trabajamos dentro del mismo sistema que el resto de canales.",
    ],
    steps: [
      { title: "Configuración", description: "Instalamos tracking correcto y estructuramos campañas desde cero o auditamos las existentes." },
      { title: "Pruebas creativas", description: "Lanzamos variaciones de anuncios y públicos para encontrar qué combinación realmente rinde." },
      { title: "Optimización semanal", description: "Ajustamos presupuesto y pausamos lo que no cumple el costo por resultado objetivo." },
    ],
    faq: [
      { question: "¿Cuál es la inversión mínima recomendada?", answer: "Depende del sector y objetivo; en la fase de diagnóstico te damos un rango realista antes de empezar a invertir." },
      { question: "¿El presupuesto de medios está incluido en el fee?", answer: "No, el fee de gestión es independiente del presupuesto que inviertes en las plataformas publicitarias." },
      { question: "¿En qué plataformas pueden gestionar campañas?", answer: "Principalmente Meta Ads, Google Ads y TikTok Ads, según en cuál esté realmente tu audiencia." },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    heading: "Agencia SEO",
    tagline: "Posicionamiento que no depende de un solo cambio de algoritmo.",
    summary:
      "SEO técnico, contenido, SEO local y visibilidad en buscadores con IA, con auditoría inicial e informe mensual.",
    description:
      "Trabajamos SEO técnico, de contenido y de autoridad en paralelo. No prometemos posición número uno en una palabra clave suelta: construimos tráfico orgánico sostenible que sigue creciendo mes a mes.",
    deliverables: [
      "Auditoría técnica completa (velocidad, indexación, estructura)",
      "Investigación y arquitectura de palabras clave por intención de búsqueda",
      "Plan de contenido optimizado para SEO, con calendario mensual",
      "Estrategia de enlazado interno y externo",
      "Reporte mensual de posiciones, tráfico orgánico y conversiones",
    ],
    idealFor:
      "Negocios que dependen demasiado de la publicidad de pago y quieren un canal de captación propio a medio plazo.",
    local: [
      "Trabajamos el posicionamiento SEO de empresas de Barcelona que quieren aparecer cuando sus clientes las buscan en Google, sin depender únicamente de la publicidad.",
      "Para negocios que atienden sobre todo a clientes de su zona, el SEO local es el punto de partida: ficha de Google Business, presencia en Google Maps y páginas optimizadas para búsquedas en Barcelona y alrededores.",
      "El SEO es un trabajo acumulativo: los primeros resultados suelen verse a partir del tercer mes. Por eso cada plan empieza con una auditoría, se mide con un informe mensual de posiciones y tráfico, y se trabaja a medio plazo.",
    ],
    steps: [
      { title: "Auditoría", description: "Revisamos la salud técnica del sitio y dónde estás perdiendo posiciones frente a tu competencia." },
      { title: "Arquitectura y contenido", description: "Reestructuramos lo necesario y publicamos contenido pensado para intención de búsqueda real." },
      { title: "Autoridad y seguimiento", description: "Construimos enlaces relevantes y medimos evolución mes a mes." },
    ],
    guide: [
      {
        title: "Qué hace una agencia SEO",
        intro: "El posicionamiento se trabaja en cuatro frentes a la vez. Si falla uno, los demás rinden menos.",
        variant: "cards",
        items: [
          { title: "SEO técnico", text: "Que Google pueda rastrear e indexar tu web sin problemas: velocidad, estructura, versión móvil, enlaces rotos y datos estructurados." },
          { title: "Contenido", text: "Páginas y artículos que responden a lo que busca tu cliente, con las palabras que usa y la información que necesita para decidir." },
          { title: "Autoridad", text: "Enlaces y menciones desde otras webs relevantes: para Google, una señal de confianza que no se consigue solo desde tu propia web." },
          { title: "Medición", text: "Posiciones, tráfico y contactos cada mes, para saber qué funciona y dónde poner el esfuerzo del mes siguiente." },
        ],
      },
      {
        title: "SEO local en Barcelona",
        intro: "Si atiendes sobre todo a clientes de tu zona, el SEO local es lo que más rápido se nota: aparecer en Google Maps y en las búsquedas \"cerca de mí\".",
        variant: "cards",
        items: [
          { title: "Ficha de Google Business", text: "Completa y actualizada: categorías, servicios, horarios, fotos y publicaciones. Es lo primero que ve quien te busca en Maps." },
          { title: "Reseñas reales", text: "Pedir reseñas a tus clientes y responderlas todas. Influyen en el orden de Google Maps y en la decisión de quien compara." },
          { title: "Páginas por servicio y zona", text: "Si atiendes en barrios o municipios concretos, una página útil por zona ayuda; copiar la misma página cambiando solo el nombre del barrio, no." },
          { title: "Datos coherentes", text: "El mismo nombre, dirección y teléfono en tu web, tu ficha y los directorios donde apareces." },
        ],
      },
      {
        title: "SEO para buscadores con inteligencia artificial (GEO)",
        intro: "Los resúmenes con IA de Google y asistentes como ChatGPT responden preguntas citando páginas web. Trabajamos tu web para que sea una de esas fuentes.",
        variant: "cards",
        items: [
          { title: "Respuestas directas", text: "Preguntas como títulos y respuestas claras de pocas líneas al principio, el formato que más se extrae y se cita." },
          { title: "Datos estructurados", text: "Marcado de servicios, preguntas frecuentes y artículos para que buscadores e IA entiendan qué ofreces, a qué precio y dónde." },
          { title: "Quién hay detrás", text: "Información verificable sobre la empresa y sus responsables: los buscadores y las IA priorizan fuentes con autoría clara." },
          { title: "Menciones fuera de tu web", text: "Directorios, perfiles y artículos que hablan de tu empresa: las IA se fijan en lo que dicen otras fuentes, no solo tú." },
        ],
      },
      {
        title: "Cómo elegir una agencia SEO",
        intro: "Antes de contratar, comprueba estos cuatro puntos.",
        variant: "cards",
        items: [
          { title: "No promete posiciones", text: "Nadie controla Google. Desconfía de quien garantiza la primera posición o resultados en pocas semanas." },
          { title: "Empieza con una auditoría", text: "Sin saber de dónde parte tu web y qué hace tu competencia, cualquier plan es una suposición." },
          { title: "Informa en lenguaje de negocio", text: "Un informe mensual que hable de visitas y contactos, no solo de métricas técnicas." },
          { title: "Condiciones claras", text: "Qué incluye cada mes, cuánto cuesta, la permanencia y que los contenidos y accesos son tuyos." },
        ],
      },
    ],
    faq: [
      { question: "¿Cuánto cuesta una agencia SEO en Barcelona?", answer: `En Dos Studio, el SEO cuesta ${price("SEO01")} al mes el plan SEO Local, ${price("SEO02")} el SEO Growth y ${price("SEO03")} el SEO Pro, sin IVA, con una permanencia mínima de 6 meses. El punto de partida es una auditoría SEO de ${price("AUD03")}, que se descuenta si contratas un servicio en los 60 días siguientes.` },
      { question: "¿Cuánto se tarda en ver resultados de SEO?", answer: "Los primeros resultados suelen verse a partir del tercer mes, y consolidarlos lleva normalmente de 4 a 6 meses, según la competencia de tu sector." },
      { question: "¿Qué es el SEO local?", answer: "Es el trabajo para aparecer en Google Maps y en las búsquedas con intención local, como \"agencia de marketing en Barcelona\" o \"cerca de mí\". Se basa en la ficha de Google Business, las reseñas y páginas optimizadas para tu zona." },
      { question: "¿Qué es el GEO o SEO para inteligencia artificial?", answer: "Es preparar tu web para que los buscadores con IA (como los resúmenes de Google o ChatGPT) la entiendan y la citen: respuestas directas, datos estructurados, autoría clara y menciones en otras webs. Se trabaja junto al SEO de siempre, no en su lugar." },
      { question: "¿Escribís vosotros el contenido o lo hace mi equipo?", answer: "Podemos encargarnos de la redacción completa o trabajar sobre el contenido que prepare tu equipo, optimizándolo para SEO." },
      { question: "¿Garantizáis la primera posición en Google?", answer: "No. Nadie puede garantizar posiciones concretas de forma honesta. Sí nos comprometemos con el proceso y con informes transparentes cada mes." },
    ],
  },
  {
    slug: "email-marketing",
    title: "Email marketing",
    heading: "Agencia de email marketing",
    tagline: "El canal con mejor retorno cuando se segmenta bien, en lugar de disparar a toda tu lista.",
    summary:
      "Email marketing para empresas de Barcelona: automatizaciones, campañas segmentadas y emails que no acaban en spam.",
    description:
      "Diseñamos flujos automáticos y campañas puntuales que tratan a cada segmento de tu lista de forma distinta, en lugar de mandar el mismo correo a todo el mundo. El objetivo siempre es ingreso incremental, no solo tasa de apertura.",
    deliverables: [
      "Automatización de bienvenida, carrito abandonado y post-compra",
      "Segmentación de base según comportamiento e intereses",
      "Diseño de plantillas responsive alineadas a tu marca",
      "Calendario de campañas puntuales (lanzamientos, promociones)",
      "Reporte mensual de ingresos atribuidos al canal",
    ],
    idealFor:
      "Ecommerce y negocios con base de clientes propia que hoy no está siendo aprovechada más allá de un newsletter esporádico.",
    local: [
      "Ayudamos a empresas de Barcelona a convertir su base de contactos en un canal de ventas: segmentación por comportamiento, automatizaciones que trabajan solas y campañas con objetivo.",
      "El email marketing suele ser el canal más rentable para negocios que ya tienen clientes o una lista de contactos y no les están vendiendo nada más allá de la primera compra.",
      "Se presupuesta a medida y se coordina con la web, las redes y la automatización para que cada mensaje llegue en el momento adecuado.",
    ],
    steps: [
      { title: "Segmentación", description: "Ordenamos tu base según comportamiento real de compra e interés." },
      { title: "Automatizaciones", description: "Construimos los flujos que trabajan solos: bienvenida, recuperación, fidelización." },
      { title: "Campañas y medición", description: "Sumamos campañas puntuales y medimos ingreso incremental generado por el canal." },
    ],
    guide: [
      {
        title: "Qué emails trabajamos",
        intro: "No todo es el newsletter. Un buen canal de email combina mensajes automáticos que trabajan solos con campañas que empujan las ventas en momentos concretos.",
        variant: "cards",
        items: [
          { title: "Automatizaciones", text: "Bienvenida, carrito abandonado, posventa y reactivación: se configuran una vez y se envían solas cuando el contacto hace algo." },
          { title: "Campañas puntuales", text: "Lanzamientos, promociones y fechas clave del calendario comercial, enviadas a cada segmento con un mensaje distinto." },
          { title: "Newsletter de contenido", text: "Un envío periódico con contenido útil que mantiene la relación con quien todavía no está listo para comprar." },
        ],
      },
      {
        title: "Que tus emails lleguen a la bandeja de entrada",
        intro: "De poco sirve un buen email si acaba en spam. Desde 2024, Gmail y Yahoo exigen a los remitentes masivos autenticar su dominio y ofrecer la baja en un clic; lo dejamos configurado desde el principio.",
        variant: "cards",
        items: [
          { title: "Dominio autenticado", text: "Registros SPF, DKIM y DMARC en tu dominio para que los proveedores de correo confíen en tus envíos." },
          { title: "Baja en un clic", text: "Un enlace visible para darse de baja en cada email. Es obligatorio y además reduce las quejas por spam." },
          { title: "Lista limpia", text: "Fuera los correos que rebotan o que llevan meses sin abrir: envías menos, pero llegas mejor." },
          { title: "Ritmo constante", text: "Una frecuencia de envío estable y predecible, sin pasar de no enviar nada a enviar a toda la lista de golpe." },
        ],
      },
      {
        title: "Email marketing y protección de datos",
        intro: "En España, los emails comerciales necesitan el consentimiento del destinatario o una relación previa como cliente. Lo cuidamos en cada paso.",
        variant: "cards",
        items: [
          { title: "Consentimiento claro", text: "Formularios de suscripción que explican qué va a recibir la persona y casillas que no vienen marcadas de serie." },
          { title: "Baja siempre disponible", text: "Cada email permite darse de baja de forma sencilla y gratuita, y la baja se aplica en todas las listas." },
          { title: "Solo los datos necesarios", text: "Pedimos únicamente los datos que se van a usar para segmentar, y nada más." },
        ],
      },
      {
        title: "Qué medimos",
        intro: "La tasa de apertura ya no es fiable por sí sola: algunos gestores de correo abren los emails automáticamente para proteger la privacidad. Por eso medimos lo que importa al negocio.",
        variant: "cards",
        items: [
          { title: "Clics y conversiones", text: "Cuántas personas hacen clic y cuántas acaban comprando, reservando o pidiendo información." },
          { title: "Ingresos atribuidos", text: "Las ventas que llegan desde cada automatización y cada campaña, para saber qué merece más esfuerzo." },
          { title: "Bajas y quejas", text: "La señal de que la frecuencia o el mensaje no encajan con lo que espera tu lista." },
          { title: "Crecimiento de la lista", text: "Cuántos contactos nuevos entran y desde dónde, para reforzar las fuentes que mejor funcionan." },
        ],
      },
    ],
    faq: [
      { question: "¿Cuánto cuesta el email marketing?", answer: "No es un servicio con tarifa fija: se presupuesta a medida según el número de automatizaciones, las campañas al mes y el estado de tu base de contactos. Empezamos con una llamada de 30 minutos y te enviamos un presupuesto cerrado antes de empezar." },
      { question: "¿Es legal enviar emails comerciales a mis contactos?", answer: "Sí, si han dado su consentimiento o son clientes tuyos y les ofreces productos o servicios similares a los que ya compraron. Cada email debe incluir una forma sencilla de darse de baja. Si tienes dudas sobre tu caso, consulta con un asesor en protección de datos." },
      { question: "¿Por qué mis emails llegan a spam?", answer: "Lo más habitual es un dominio sin autenticar (SPF, DKIM y DMARC), una lista con muchos correos inválidos o envíos irregulares a toda la base. Revisamos esos puntos antes de la primera campaña." },
      { question: "¿Qué plataforma de email usan?", answer: "Trabajamos con las plataformas más extendidas del mercado (Klaviyo, Mailchimp, Brevo); si ya usas una, nos adaptamos a ella." },
      { question: "¿Necesito tener ya una base de contactos?", answer: "Ayuda, pero no es obligatorio: también diseñamos la estrategia de captación de base como parte del servicio." },
      { question: "¿Cuántas campañas puntuales se envían al mes?", answer: "Se define en la fase de estrategia según tu calendario comercial; lo habitual es entre 2 y 4 campañas puntuales mensuales." },
    ],
  },
  {
    slug: "automatizacion",
    title: "Automatización",
    tagline: "Que ningún lead se enfríe esperando una tarea manual.",
    summary:
      "Flujos que conectan formularios, CRM y campañas, para que ningún lead se enfríe esperando una tarea manual.",
    description:
      "Conectamos las herramientas que ya usas — formularios, CRM, WhatsApp, email — para que la información fluya sola y tu equipo comercial reciba leads listos para trabajar, no listas de contactos sin contexto.",
    deliverables: [
      "Mapeo de tu proceso comercial actual y puntos de fuga",
      "Automatización de asignación y seguimiento de leads en tu CRM",
      "Conexión entre formularios web, WhatsApp y email marketing",
      "Alertas automáticas para tu equipo comercial",
      "Documentación clara de cada flujo para tu equipo interno",
    ],
    idealFor:
      "Equipos comerciales que reciben leads pero los gestionan manualmente, con riesgo de perder oportunidades por demora.",
    local: [
      "Automatizamos los procesos de marketing y ventas de empresas de Barcelona para que ningún lead se quede sin respuesta: asignación, seguimiento y alertas conectando las herramientas que ya usas.",
      "Primero mapeamos tu proceso actual de principio a fin para detectar dónde se pierden oportunidades, y después construimos los flujos y los ajustamos según los resultados reales.",
      "La automatización se presupuesta a medida y se integra con tu web, tu CRM y tu email marketing.",
    ],
    steps: [
      { title: "Mapeo", description: "Revisamos tu proceso actual de principio a fin y detectamos dónde se pierden leads." },
      { title: "Construcción de flujos", description: "Conectamos tus herramientas para automatizar asignación, seguimiento y alertas." },
      { title: "Ajuste continuo", description: "Monitoreamos el flujo real de leads y ajustamos reglas según resultados." },
    ],
    faq: [
      { question: "¿Qué herramientas necesito tener para automatizar?", answer: "Como mínimo un CRM o una hoja de cálculo estructurada; en el diagnóstico te decimos si conviene sumar alguna herramienta nueva." },
      { question: "¿Pueden conectar WhatsApp Business?", answer: "Sí, es una de las integraciones más comunes que armamos, junto con formularios web y email marketing." },
      { question: "¿Esto reemplaza a mi equipo comercial?", answer: "No, lo libera de tareas repetitivas de seguimiento para que se enfoque en cerrar, no en recordar a quién escribirle." },
    ],
  },
  {
    slug: "consultoria-estrategica",
    title: "Consultoría estratégica",
    heading: "Consultoría estratégica de marketing",
    tagline: "Una consultora estratégica para cuando el reto no es ejecutar más, sino decidir qué ejecutar primero.",
    summary:
      "Diagnóstico, plan trimestral y prioridades claras cuando el reto no es ejecutar más, sino decidir qué ejecutar primero.",
    description:
      "Trabajamos como el criterio externo que le falta a muchos equipos de marketing internos: revisamos qué está pasando en todos tus canales a la vez y entregamos un plan trimestral con prioridades claras, no una lista infinita de recomendaciones.",
    deliverables: [
      "Diagnóstico integral de todos los canales activos",
      "Plan estratégico trimestral con prioridades y responsables",
      "Definición de KPIs por canal y por objetivo de negocio",
      "Sesión mensual de seguimiento y ajuste de plan",
      "Acompañamiento a tu equipo interno o a otras agencias que ya trabajan contigo",
    ],
    idealFor:
      "Equipos con varios canales activos (y a veces varias agencias) que necesitan una sola cabeza estratégica ordenando el conjunto.",
    local: [
      "Acompañamos a empresas de Barcelona que no tienen departamento de marketing, o que tienen equipo pero les falta dirección: objetivos, prioridades, presupuesto y un plan común para todos los canales.",
      "Coordinamos a quien ejecuta, sea nuestro equipo o tus proveedores actuales, y medimos lo que funciona con un cuadro de mando con los KPI de tu negocio.",
      "Puedes empezar con una consultoría mensual o con la dirección de marketing externa, según el nivel de acompañamiento que necesites.",
    ],
    guide: [
      {
        title: "Cuándo necesita tu empresa una consultoría estratégica",
        intro: "Es para empresas que no tienen departamento de marketing, o que tienen equipo pero les falta dirección. Estas son las señales más habituales.",
        variant: "cards",
        items: [
          { title: "Acciones sueltas sin un plan común", text: "Redes, web, anuncios y email avanzan por separado. Cada acción tiene sentido por sí sola, pero no suman hacia un mismo objetivo." },
          { title: "No sabes en qué invertir primero", text: "Hay más ideas que presupuesto. Hace falta priorizar qué mueve el negocio este trimestre y qué puede esperar." },
          { title: "Proveedores sin coordinación", text: "Trabajas con varios freelances o agencias y nadie tiene la visión de conjunto. Coordinarlos acaba siendo tu trabajo." },
          { title: "Decisiones sin datos", text: "Se decide por intuición porque no hay un cuadro de mando con los KPI del negocio que diga qué funciona y qué no." },
        ],
      },
      {
        title: "Qué incluye la consultoría estratégica de marketing",
        intro: "Definimos objetivos, prioridades y presupuesto, coordinamos a quien ejecuta y medimos lo que funciona.",
        variant: "cards",
        items: [
          { title: "Plan de marketing", text: "Objetivos y prioridades por trimestre, con un plan de acción claro en lugar de una lista infinita de recomendaciones." },
          { title: "Sesiones con dirección", text: "Sesiones de trabajo periódicas para tomar decisiones con el contexto completo de tu negocio." },
          { title: "Coordinación de canales y proveedores", text: "Ordenamos quién hace qué, sea nuestro equipo, tu equipo interno o tus proveedores actuales." },
          { title: "Cuadro de mando", text: "Los KPI de tu negocio en un mismo lugar, para decidir con datos y ajustar el plan cada mes." },
        ],
      },
      {
        title: "Consultoría mensual o dirección de marketing externa",
        intro: "Dos niveles de acompañamiento, con precio cerrado y compromiso de 3 meses.",
        variant: "cards",
        items: [
          { title: `Consultoría estratégica · ${price("EST01")}/mes`, text: "Una sesión mensual de 2 horas, plan de acción y seguimiento por email. Para empresas que ejecutan con su equipo y necesitan criterio externo." },
          { title: `Dirección de marketing externa · ${price("EST02")}/mes`, text: "Dos sesiones al mes, plan trimestral, coordinación de canales y proveedores, cuadro de mando e informe mensual. Funciona como tu departamento de marketing externo." },
        ],
      },
      {
        title: "Consultora estratégica o agencia de marketing",
        intro: "No son lo mismo, aunque muchas empresas necesitan las dos cosas.",
        variant: "cards",
        items: [
          { title: "Consultora estratégica", text: "Define el rumbo: objetivos, prioridades, presupuesto y cómo se mide. No necesariamente ejecuta." },
          { title: "Agencia de marketing", text: "Ejecuta acciones: web, redes, SEO o campañas. Sin una estrategia común, cada canal puede tirar hacia un lado distinto." },
          { title: "Dos Studio", text: "Hacemos las dos: la consultoría marca el plan y, si lo necesitas, ejecutamos con nuestros servicios de web, SEO y redes bajo la misma estrategia." },
        ],
      },
    ],
    steps: [
      { title: "Diagnóstico", description: "Revisamos cada canal activo, su rendimiento real y dónde hay solapamiento o vacíos." },
      { title: "Plan trimestral", description: "Definimos prioridades, KPIs y un plan de trabajo claro para los siguientes 90 días." },
      { title: "Seguimiento", description: "Nos reunimos mensualmente para ajustar el plan según lo que los datos muestran." },
    ],
    faq: [
      { question: "¿Esto sustituye a mi agencia o equipo actual?", answer: "No necesariamente: muchas veces trabajamos como la cabeza estratégica que coordina a tu equipo interno o a otros proveedores, no para reemplazarlos." },
      { question: "¿Cada cuánto nos reunimos?", answer: "Depende del plan: la consultoría estratégica incluye una sesión mensual de 2 horas con plan de acción y seguimiento por email; la dirección de marketing externa incluye dos sesiones al mes, plan trimestral e informe mensual." },
      { question: "¿Es un servicio solo de diagnóstico o también ejecutan?", answer: "La consultoría se centra en diagnóstico y estrategia; la ejecución puede sumarse combinando este servicio con cualquiera de los otros siete." },
      { question: "¿Qué es una consultoría estratégica de marketing?", answer: "Es un servicio para definir objetivos, prioridades y presupuesto de marketing, coordinar a quien ejecuta y medir lo que funciona con los KPI del negocio, en lugar de hacer acciones sueltas." },
      { question: "¿Podéis actuar como departamento de marketing externo?", answer: "Sí: la dirección de marketing externa incluye dos sesiones al mes, plan trimestral, coordinación de canales y proveedores, cuadro de mando e informe mensual." },
      { question: "¿Es adecuada para pymes?", answer: "Sí. Está pensada para empresas que no tienen departamento de marketing, o que tienen equipo pero les falta dirección." },
      { question: "¿Qué diferencia hay entre una consultora estratégica y una agencia de marketing?", answer: "La consultora define el rumbo y el plan; la agencia ejecuta las acciones. En Dos Studio puedes contratar solo la estrategia o combinarla con la ejecución." },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
