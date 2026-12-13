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
