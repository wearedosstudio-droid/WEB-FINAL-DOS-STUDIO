import Link from "next/link";
import Container from "./Container";

/**
 * Cabecera de página interior sobre la superficie oscura de marca.
 * Reutilizada por /servicios, /portfolio y el resto de páginas internas
 * para que todas compartan la misma entrada visual.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
  aside,
  crumbs,
}: {
  eyebrow: string;
  /** Migas de pan visibles (la última es la página actual). */
  crumbs?: { label: string; href: string }[];
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="px-3 md:px-4">
      <div className="bg-brand-glow relative overflow-hidden rounded-[2rem] text-white md:rounded-[2.5rem]">
        <div className="bg-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_70%_20%,black,transparent)]" />
        <Container
          className={`relative grid gap-12 py-16 md:py-24 ${aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end" : ""}`}
        >
          <div className="max-w-3xl">
            {crumbs && (
              <nav aria-label="Migas de pan" className="mb-8">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-white/55">
                  {crumbs.map((c, i) => (
                    <li key={c.href} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden="true">/</span>}
                      {i < crumbs.length - 1 ? (
                        <Link href={c.href} className="transition-colors hover:text-white">
                          {c.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-white/80">
                          {c.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <span className="eyebrow-dark">{eyebrow}</span>
            <h1 className="mt-7 text-balance font-display text-[2.6rem] font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            {intro && <div className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</div>}
            {children && <div className="mt-10">{children}</div>}
          </div>
          {aside}
        </Container>
      </div>
    </section>
  );
}
