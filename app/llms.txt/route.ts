import { services } from "@/lib/services";
import { blogPosts } from "@/lib/blog";
import { categories, packs, priceSuffix, startingPrice } from "@/lib/portfolio";
import { contact, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: resumen en texto plano para buscadores con IA (estándar emergente).
 * Se genera con los mismos datos de la web, así que nunca se desactualiza.
 */
export function GET() {
  const lines = [
    "# Dos Studio",
    "",
    "> Agencia de marketing digital en Barcelona, fundada en 2026 por dos socios. Construye y hace crecer el ecosistema digital de las empresas: estrategia, diseño web, SEO, redes sociales, branding y datos, con servicios de precio y alcance cerrados (precios sin IVA).",
    "",
    "## Servicios",
    ...services.map((s) => `- [${s.heading ?? s.title} en Barcelona](${siteUrl}/servicios/${s.slug}): ${s.summary}`),
    "",
    "## Precios (Portfolio 2026, sin IVA)",
    ...categories.map((c) => {
      const from = startingPrice(c.id);
      return from ? `- ${c.title}: desde ${from.price} ${priceSuffix(from)}` : `- ${c.title}`;
    }),
    ...packs.map((p) => `- Pack ${p.name}: ${p.price}/mes (${p.audience.toLowerCase()})`),
    `- Todos los planes y condiciones: ${siteUrl}/servicios`,
    "",
    "## Páginas clave",
    `- [Servicios paquetizados y tarifas](${siteUrl}/servicios)`,
    `- [Portfolio 2026 completo](${siteUrl}/portfolio)`,
    `- [Proceso de trabajo](${siteUrl}/proceso)`,
    `- [Nosotros](${siteUrl}/nosotros)`,
    `- [Contacto](${siteUrl}/contacto)`,
    "",
    "## Artículos",
    ...blogPosts.map((p) => `- [${p.title}](${siteUrl}/blog/${p.slug}): ${p.excerpt}`),
    "",
    "## Contacto",
    `- Email: ${contact.email}`,
    ...contact.phones.map((p) => `- Teléfono: ${p.label}`),
    `- Ubicación: ${contact.city}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
