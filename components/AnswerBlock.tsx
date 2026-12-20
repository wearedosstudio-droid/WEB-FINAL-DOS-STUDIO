import Link from "next/link";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";

type AnswerBlockProps = {
  eyebrow: string;
  /** Pregunta tal como la haría alguien en Google o en un asistente de IA. */
  question: string;
  /** Respuesta directa de 40–60 palabras, autosuficiente (AEO/GEO). */
  answer: string;
  links?: { href: string; label: string }[];
  className?: string;
};

/**
 * Pregunta + respuesta directa: el formato que los buscadores y asistentes
 * de IA extraen para responder. La respuesta se entiende sin contexto.
 */
export default function AnswerBlock({ eyebrow, question, answer, links = [], className = "" }: AnswerBlockProps) {
  return (
    <section className={`py-20 md:py-28 ${className}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="mt-6 text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-[2.6rem]">
              {question}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border-l-2 border-violet pl-6 md:pl-8">
              <p className="text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">{answer}</p>
              {links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-violet"
                    >
                      {l.label}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
