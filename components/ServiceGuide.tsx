import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import type { GuideSection } from "@/lib/services";

/**
 * Secciones tipo guía de una página de servicio: responden a los temas que
 * cubren las agencias mejor posicionadas, con contenido propio.
 */
export default function ServiceGuide({ sections }: { sections: GuideSection[] }) {
  return (
    <>
      {sections.map((section, si) => (
        <section key={section.title} className={`border-t border-line py-20 ${si % 2 === 1 ? "bg-[#F7F5FF]" : ""}`}>
          <Container>
            <Reveal className="max-w-2xl">
              <h2 className="section-title-sm">{section.title}</h2>
              {section.intro && <p className="mt-5 leading-relaxed text-graphite">{section.intro}</p>}
            </Reveal>

            {section.variant === "steps" ? (
              <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {section.items.map((item, i) => (
                  <li key={item.title}>
                    <Reveal delay={i * 0.06} className="h-full">
                      <div className="flex h-full flex-col rounded-[1.5rem] bg-midnight p-7 text-white">
                        <span className="font-mono text-xs font-semibold text-violet-light">0{i + 1}</span>
                        <h3 className="mt-8 font-display text-lg font-bold leading-snug">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            ) : (
              <ul
                className={`mt-12 grid gap-4 sm:grid-cols-2 ${
                  section.items.length % 3 === 0 ? "lg:grid-cols-3" : section.items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-4"
                }`}
              >
                {section.items.map((item, i) => (
                  <li key={item.title}>
                    <Reveal delay={i * 0.06} className="h-full">
                      <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_30px_70px_-45px_rgba(27,14,102,0.55)]">
                        <svg
                          viewBox="0 0 100 100"
                          className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 text-violet-soft transition-transform duration-700 group-hover:rotate-90"
                          aria-hidden="true"
                        >
                          <path d="M0 0 H100 A100 100 0 0 1 0 100 Z" fill="currentColor" />
                        </svg>
                        <h3 className="relative font-display text-lg font-bold leading-snug">{item.title}</h3>
                        <p className="relative mt-3 text-sm leading-relaxed text-graphite">{item.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            {section.note && (
              <p className="mt-6 max-w-3xl rounded-2xl border border-violet/20 border-l-4 border-l-violet bg-violet-soft/60 p-5 text-sm leading-relaxed text-ink">
                {section.note}
              </p>
            )}
          </Container>
        </section>
      ))}
    </>
  );
}
