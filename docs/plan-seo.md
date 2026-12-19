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
- **Verificación antes de publicar:** `npm run lint`, `npm run build`,
  capturas a 1440, 820 y 390 px sin scroll horizontal, canónica y JSON-LD
  válidos, enlaces internos sin 404.

## Tareas

> Prioridad: primero las búsquedas que ya tienen impresiones en Search Console (revisión del 2026-12-19).

- [x] 2026-12-17 · Páginas de servicio: títulos con precio, tabla de precios, sección "… en Barcelona", FAQ con marcado (PR #7)
- [x] 2026-12-18 · Gestión de redes sociales: temas de la competencia (qué red necesita tu empresa, por qué no venden, mes de trabajo, reels y TikTok, interno vs. freelance vs. agencia), corrección de datos según el Portfolio y cabecera PageHero en todos los servicios (PR #8)
- [x] 2026-12-19 · Diseño web: tipos de web, por qué una web no genera contactos, qué debe incluir un presupuesto, plataformas (a medida, Shopify, WooCommerce), agencia o freelance y FAQ del Portfolio (PR #9)
- [ ] Branding (prioridad por Search Console: "branding studio" 24 impresiones, "servicios de branding", "estudio de diseño estratégico barcelona"): ampliar con los temas de la competencia, usar de forma natural "estudio de branding en Barcelona" y "servicios de branding", FAQ y cabecera
- [ ] Consultoría estratégica (prioridad por Search Console: "consultoría estratégica marketing", "consultora estratégica barcelona"): ampliar con los temas de la competencia y FAQ con datos del Portfolio (EST01, EST02)
- [ ] Blog: reorientar el artículo de rediseño a la búsqueda "cómo saber si mi web necesita un rediseño" (título, subtítulos, lista de señales) y enlazarlo con diseño web
- [ ] Diseño web: incluir de forma natural "estudio de diseño web en Barcelona" (búsqueda con impresiones) en la cabecera y la sección local
- [ ] SEO: cuánto cuesta una agencia SEO en Barcelona, SEO local por barrios, visibilidad en buscadores de IA (GEO)
- [ ] Diseño: plantilla de artículo del blog (cabecera, índice de contenidos, lectura cómoda, artículos relacionados por categoría) y listado del blog
- [ ] Home: sección "Agencia de marketing digital en Barcelona: qué hacemos y para quién" con búsquedas clave
- [ ] Artículo: diseño web para pymes en Barcelona
- [ ] Artículo: community manager en Barcelona: precio y freelance vs. agencia
- [ ] Branding, publicidad digital, email marketing y automatización: ampliar con los temas de la competencia
- [ ] Enlazado interno: enlaces contextuales de artículos a servicios y entre servicios relacionados
- [ ] Diseño: página de contacto con más confianza (qué pasa tras enviar, plazos, llamada de 30 minutos)
- [ ] Artículo: guía de SEO local en Barcelona y ficha de Google Business
- [ ] Imagen para redes (Open Graph) propia por artículo y por servicio
- [ ] Rendimiento: revisar el LCP de la home en móvil
