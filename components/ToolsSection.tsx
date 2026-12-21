import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import { toolGroups, type ToolGroup } from "@/lib/tools";

type ToolsSectionProps = {
  /** Grupos a mostrar; por defecto, todos. */
  groups?: ToolGroup["id"][];
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  className?: string;
};

/**
 * Herramientas con las que trabajamos, agrupadas por disciplina.
 * Logos monocromos (toman el color de la marca al pasar el ratón) y nombre en
 * texto, para que se lean también sin imagen.
 */
export default function ToolsSection({
  groups,
  eyebrow = "Herramientas",
  title = (
    <>
      Las herramientas cambian. <span className="text-violet">El criterio, no.</span>
    </>
  ),
  intro = "Elegimos la plataforma que mejor encaja con cada proyecto, no la que nos resulta más cómoda: webs a medida o en WordPress, Webflow y Framer, tiendas online en Shopify y WooCommerce, y medición con Google Analytics, Search Console y Semrush.",
  className = "",
}: ToolsSectionProps) {
  const shown = groups ? toolGroups.filter((g) => groups.includes(g.id)) : toolGroups;

  return (
    <section className={`py-24 md:py-32 ${className}`}>
      <Container>
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-6 max-w-3xl text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-graphite">{intro}</p>
        </Reveal>

        <div className={`mt-14 grid gap-x-10 gap-y-12 ${shown.length > 2 ? "lg:grid-cols-2" : ""}`}>
          {shown.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.06}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet">
                {group.title}
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.tools.map((tool) => (
                  <li
                    key={tool.name}
                    style={{ "--brand": tool.color } as React.CSSProperties}
                    className="group flex min-h-[3.75rem] items-center gap-3 rounded-2xl border border-line bg-paper px-3.5 py-3 sm:px-4 transition-colors duration-300 hover:border-violet/40"
                  >
                    {tool.path ? (
                    <svg
                        viewBox={tool.viewBox ?? "0 0 24 24"}
                        aria-hidden="true"
                        className={`shrink-0 fill-ink transition-colors duration-300 group-hover:fill-[var(--brand)] ${
                          tool.viewBox ? "h-[1.05rem] w-[5.2rem]" : "h-6 w-6"
                        }`}
                      >
                        <path d={tool.path} />
                      </svg>
                    ) : (
                      // Sin icono libre: marca neutra en lugar de un logotipo improvisado
                      <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-md border-2 border-ink/80 transition-colors duration-300 group-hover:border-violet" />
                    )}
                    {/* Los logotipos anchos ya incluyen el nombre de la marca */}
                    <span
                      className={
                        tool.viewBox ? "sr-only" : "text-[0.8rem] font-semibold leading-tight text-ink sm:text-sm"
                      }
                    >
                      {tool.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-xs text-graphite/80">
          Las marcas y logotipos pertenecen a sus respectivos propietarios.
        </p>
      </Container>
    </section>
  );
}
