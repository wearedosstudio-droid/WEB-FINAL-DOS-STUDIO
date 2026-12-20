/** Datos globales del sitio, compartidos por metadata, JSON-LD y componentes. */
/**
 * Dominio canónico. Debe ser la versión que sirve la web sin redirigir:
 * dosstudiomarketing.com redirige (308) a www.dosstudiomarketing.com, que es
 * además la propiedad verificada en Search Console.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dosstudiomarketing.com").replace(/\/$/, "");

export const contact = {
  email: "wearedosstudio@gmail.com",
  phones: [
    { label: "+34 684 34 29 84", href: "tel:+34684342984" },
    { label: "+34 635 37 27 54", href: "tel:+34635372754" },
  ],
  city: "Barcelona, España",
};

/**
 * Imagen para redes (Open Graph). Las páginas que definen su propio
 * `openGraph` sustituyen el del layout, así que deben incluirla.
 */
export const ogImages = [
  { url: "/opengraph-image", width: 1200, height: 630, alt: "Dos Studio — Agencia de marketing digital en Barcelona" },
];

/** Ajusta una descripción a `max` caracteres sin cortar palabras (Google corta a partir de ~160). */
export function fitDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}
