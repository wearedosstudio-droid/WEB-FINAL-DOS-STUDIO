# Plan de mejora diaria — SEO y diseño

Una mejora concreta al día, verificada antes de publicar. La rutina diaria
toma la **primera tarea sin marcar**, la implementa, la publica y la marca
como hecha con la fecha y el pull request.

## Reglas
- **Nada inventado:** ni clientes, ni métricas, ni reseñas, ni premios, ni años
  de experiencia. Precios y condiciones solo desde `lib/portfolio.ts`
  (Portfolio 2026).
- **Competencia:** antes de tocar una página, revisar las 3–5 agencias que
  salen por encima en Google para su búsqueda y cubrir los temas que nos
  faltan **con contenido propio**. Nunca copiar textos.
- **Marca:** violeta `#5430FF`, violeta oscuro `#1B0E66`, lavanda `#EDE9FF`,
  midnight `#14122A`, negro `#0A0A0B`; Space Grotesk + Inter; isotipo y
  cuarto de círculo. Reutilizar componentes (`PageHero`, `SectionHeading`,
  `components/pricing/*`, `Reveal`…). Sin fotos de stock ni efectos de más.
- **GEO y AEO** (para aparecer en buscadores con IA y en fragmentos destacados): en cada página nueva o ampliada, al menos una pregunta como encabezado con respuesta directa de 40–60 palabras justo debajo, definiciones claras ("X es…"), listas o tablas que Google pueda usar como fragmento destacado, y datos concretos y verificables que los buscadores de IA puedan citar.
- **Verificación antes de publicar:** `npm run lint`, `npm run build`,
  capturas a 1440, 820 y 390 px sin scroll horizontal, canónica y JSON-LD
  válidos, enlaces internos sin 404.

## Revisión semanal (lunes)
Además de la tarea del día:
1. Rastrear la web publicada: sitemap, canónicas, 404, redirecciones y velocidad en móvil. Corregir lo que falle.
2. Pedir al usuario la captura de Search Console (consultas con impresiones y posición de los últimos 7 días) y repriorizar el plan.
3. Mantener al menos 5 tareas pendientes con criterio propio: primero las búsquedas con impresiones, después los temas de la competencia.

## Tareas

> Prioridad: primero las búsquedas que ya tienen impresiones en Search Console (revisión del 2026-12-21).
>
> Search Console 2026-12-21 (24 h): 51 impresiones (190 en 3 meses), posición media 75,4. Consultas: "presupuesto página web Barcelona" 15, "estudio de branding" 6, "estudio diseño web" 3, "diseño web Barcelona precios" 3, "email marketing Barcelona" 3, "gestión redes sociales Barcelona" 3, "precios diseño web Barcelona" 2, "branding studio" 2.

- [x] 2026-12-17 · Páginas de servicio: títulos con precio, tabla de precios, sección "… en Barcelona", FAQ con marcado (PR #7)
- [x] 2026-12-18 · Gestión de redes sociales: temas de la competencia (qué red necesita tu empresa, por qué no venden, mes de trabajo, reels y TikTok, interno vs. freelance vs. agencia), corrección de datos según el Portfolio y cabecera PageHero en todos los servicios (PR #8)
- [x] 2026-12-19 · Diseño web: tipos de web, por qué una web no genera contactos, qué debe incluir un presupuesto, plataformas (a medida, Shopify, WooCommerce), agencia o freelance y FAQ del Portfolio (PR #9)
- [x] 2026-12-20 · Branding: H1 "Estudio de branding en Barcelona", servicios de branding, branding vs. identidad vs. logotipo, rebranding, manual de marca, cómo elegir estudio y FAQ (PR #11)
- [x] 2026-12-20 · Consultoría estratégica: H1 "Consultoría estratégica de marketing en Barcelona", cuándo la necesitas, qué incluye, EST01 vs. EST02, consultora vs. agencia, FAQ corregida según el Portfolio (PR #12)
- [x] 2026-12-20 · Blog: artículo reorientado a "cómo saber si mi web necesita un rediseño" (8 señales, comprobación en 15 min, precios del Portfolio), misma URL (PR #12)
- [x] 2026-12-20 · Diseño web: "estudio de diseño web en Barcelona" en entradilla, descripción y texto local + artículos relacionados en cada servicio (PR #12)
- [x] 2026-12-20 · Auditoría completa SEO/GEO/AEO (SEO 7/10, GEO 5/10, AEO 6/10; informe Word y PDF entregado al usuario). Recomendaciones añadidas abajo
- [x] 2026-12-20 · Técnico (auditoría): og:image en todas las páginas, títulos ≤60 y descripciones ≤160, image y dateModified en BlogPosting (PR #16)
- [x] 2026-12-20 · Velocidad (auditoría): el titular de la home se pinta sin esperar a la animación; LCP = primer pintado (PR #16)
- [x] 2026-12-20 · AEO (auditoría): pregunta + respuesta directa en la home y en /proceso; respuesta corta, tablas de planes y FAQ con FAQPage en los 3 artículos de precios (PR #18)
- [x] 2026-12-21 · Contenido (auditoría): 3 artículos antiguos ampliados (canales, SEO vs. SEM, automatización) con respuesta corta, tablas comparativas, temas de la competencia, FAQ con FAQPage y español de España (PR #19)
- [x] 2026-12-21 · Revisión semanal: sitemap (25 URL), canónicas, enlaces internos, redirecciones y 404 correctos; LCP móvil < 1 s en home, servicio y artículo. Sin incidencias
- [x] 2026-12-20 · GEO (auditoría): /llms.txt generado con los datos de la web (PR #16)
- [x] 2026-12-21 · Presupuesto web: artículo de precios orientado a "presupuesto página web Barcelona" (título, respuesta corta, qué debe incluir un presupuesto, cómo pedirlo, FAQ), FAQ de presupuesto en diseño web, enlaces cruzados y formulario con el servicio preseleccionado (?servicio=diseno-web) (PR #24)
- [x] 2026-12-21 · Email marketing Barcelona: título y H1 "Agencia de email marketing en Barcelona", guía (tipos de email, entregabilidad SPF/DKIM/DMARC y baja en un clic, protección de datos, qué medimos), 3 FAQ nuevas (precio, legalidad, spam) y descripción con la búsqueda (PR #25)
- [x] 2026-12-21 · Estudio de branding: sección "Cómo trabaja un estudio de branding" (4 fases con entregables), "branding studio" en el texto local, FAQ "¿Qué hace un estudio de branding?" y "¿Cuánto cuesta?"; enlaces de texto a todos los servicios en la home (las pestañas solo exponían uno) y enlace desde el portfolio (PR #26)
- [x] 2026-12-22 · Artículo "Consultoría de marketing: qué es, cuándo contratarla y cuánto cuesta": respuesta corta, tabla consultoría vs CMO externo vs agencia vs equipo interno, cuándo sí y cuándo no, precios EST01/EST02/HRS01 del Portfolio, cómo elegir y FAQ; enlazado desde la página de consultoría (PR #27)
- [x] 2026-12-23 · Artículo "Branding para pymes: qué incluye y por dónde empezar": respuesta corta, tabla de piezas imprescindibles, 5 pasos, errores habituales, desde cero o rebranding, de qué depende el precio (a medida, sin tarifas inventadas) y FAQ; categoría Branding enlazada desde el servicio (PR #28)
- [x] 2026-12-20 · Blog: listado ordenado por fecha, fecha de actualización visible y en el sitemap; artículos relacionados de la misma categoría primero (PR #18)
- [x] 2026-12-24 · SEO: página de servicio como "Agencia SEO en Barcelona desde 390 €/mes"; guía (qué hace una agencia SEO, SEO local en Barcelona con barrios, GEO para buscadores con IA, cómo elegir agencia), FAQ de precio, SEO local y GEO, textos en español de España; sin pregunta de precio duplicada en los servicios (PR #29)
- [x] 2026-12-25 · Diseño del blog: portada generada con la marca para cada artículo (también imagen para redes y en BlogPosting), índice de contenidos con anclas, portadas en el listado y en "Sigue leyendo" (PR #31)
- [x] 2026-12-26 · Blog: listado con artículo destacado (el más reciente), filtro por categoría con contador y ?categoria= compartible (todos los artículos en el HTML para buscadores) y datos estructurados Blog (PR #NUM)
- [ ] Home: sección "Agencia de marketing digital en Barcelona: qué hacemos y para quién" con búsquedas clave
- [ ] Artículo: diseño web para pymes en Barcelona
- [ ] Artículo: community manager en Barcelona: precio y freelance vs. agencia
- [ ] Branding, publicidad digital, email marketing y automatización: ampliar con los temas de la competencia
- [ ] Enlazado interno: enlaces contextuales de artículos a servicios y entre servicios relacionados
- [ ] Diseño: página de contacto con más confianza (qué pasa tras enviar, plazos, llamada de 30 minutos)
- [ ] Artículo: guía de SEO local en Barcelona y ficha de Google Business
- [ ] Imagen para redes (Open Graph) propia por servicio (los artículos ya la tienen desde el PR #31)
- [x] 2026-12-20 · Rendimiento: LCP de la home en móvil = primer pintado, 0,8–1,1 s en producción (PR #16)

- [ ] BLOQUEADA hasta recibir los datos del usuario (saltar en la rutina) · GEO (auditoría): nombres, trayectoria, foto y LinkedIn de los dos socios en /nosotros; autor en los artículos con marcado Person; sameAs con los perfiles sociales; dirección o zona de servicio en web y datos estructurados
