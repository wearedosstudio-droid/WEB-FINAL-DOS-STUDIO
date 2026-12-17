import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import ServiceIcon from "@/components/ui/ServiceIcon";
import Accordion from "@/components/ui/Accordion";
import CtaBanner from "@/components/CtaBanner";
import JsonLd, { breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/site";
import PlanTable from "@/components/pricing/PlanTable";
import Callout from "@/components/ui/Callout";
import { services, getServiceBySlug, type Service } from "@/lib/services";
import {
  categories,
  priceSuffix,
  pricedCategoryBySlug,
  startingPrice,
  structure,
  type Category,
  type Plan,
} from "@/lib/portfolio";

/** "SEO" se queda igual; "Diseño web" pasa a "diseño web". */
function lower(title: string) {
  return title === title.toUpperCase() ? title : title.toLowerCase();
}

/** Categoría con tarifa publicada y plan más barato, si el servicio los tiene. */
function pricing(service: Service): { category?: Category; fromPlan?: Plan } {
  const category = categories.find((c) => c.id === pricedCategoryBySlug[service.slug]);
  return { category, fromPlan: category ? startingPrice(category.id) : undefined };
}

/** Precio corto para títulos: "590 €" o "490 €/mes". */
function shortPrice(plan: Plan) {
  return plan.fee === "Mensual" ? `${plan.price}/mes` : plan.price;
}

/** Preguntas comerciales generadas con los datos del Portfolio (precio y permanencia). */
function commercialFaq(service: Service, category?: Category, fromPlan?: Plan) {
  const name = lower(service.title);
  if (!category || !fromPlan) {
    return [
      {
        question: `¿Cuánto cuesta ${name} en Barcelona?`,
        answer: `${service.title} se presupuesta a medida según tu objetivo y el alcance del proyecto. Lo que quede fuera de un servicio se presupuesta antes de empezar, y todos los precios se indican sin IVA. Empezamos con una llamada de 30 minutos para entender tu negocio.`,
      },
    ];
  }
  const plans = category.groups.flatMap((g) => g.plans);
  const list = plans.map((p) => `${p.name}: ${p.price} ${priceSuffix(p)}`).join("; ");
  const commitments = Array.from(new Set(plans.map((p) => p.commitment)));
  const rules = commitments
    .map((c) => {
      const def = structure.commitments.find((x) => x.type === c);
      return def ? `${c}: ${def.definition.charAt(0).toLowerCase()}${def.definition.slice(1)}` : c;
    })
    .join(" ");
  return [
    {
      question: `¿Cuánto cuesta ${name} en Barcelona?`,
      answer: `En Dos Studio, ${name} parte de ${fromPlan.price} ${priceSuffix(fromPlan)} (precios sin IVA). Planes: ${list}. Todo lo que incluye cada plan está publicado en nuestra página de servicios paquetizados.`,
    },
    {
      question: `¿Hay permanencia en ${name}?`,
      answer: `${rules} Cumplido el compromiso, los servicios pasan a mensuales y las bajas se comunican con 30 días de antelación.`,
    },
  ];
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  const { fromPlan } = pricing(service);
  // Con precio: "Diseño web en Barcelona desde 590 €" (el precio mejora el CTR en Google).
  const title = fromPlan
    ? `${service.title} en Barcelona desde ${shortPrice(fromPlan)}`
    : `${service.title} en Barcelona`;
  const description = fromPlan
    ? `${service.title} en Barcelona desde ${fromPlan.price} ${priceSuffix(fromPlan)}, sin IVA. ${service.summary}`
    : `${service.summary} Agencia de marketing digital en Barcelona.`;
  return {
    // Los títulos largos se publican sin la marca para que Google no los corte.
    title: title.length > 48 ? { absolute: title } : title,
    description,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: `${title} · Dos Studio`, description, url: `/servicios/${service.slug}` },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const { category, fromPlan } = pricing(service);
  const faq = [...service.faq, ...commercialFaq(service, category, fromPlan)];

  return (
    <>
      <Header />
      <main id="contenido">
        <section className="border-b border-line py-20">
          <Container>
            <Link
              href="/#servicios"
              className="text-sm text-graphite transition-colors hover:text-ink"
            >
              ← Todos los servicios
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 text-violet">
                  <ServiceIcon slug={service.slug} className="h-7 w-7" />
                </div>
                <h1 className="text-balance mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">
                  {service.title} <span className="text-violet">en Barcelona</span>
                </h1>
                <p className="mt-5 text-lg text-graphite">{service.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contacto"
                    className="rounded-full bg-violet px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ink"
                  >
                    Solicitar una propuesta
                  </Link>
                  <Link
                    href="/proceso"
                    className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-violet hover:text-violet"
                  >
                    Ver cómo trabajamos
                  </Link>
                </div>
              </div>

              {fromPlan && category ? (
                <Link
                  href={`/servicios#${category.id}`}
                  className="group rounded-3xl bg-midnight p-7 text-white transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-light">
                    Servicio paquetizado
                  </span>
                  <span className="mt-3 block text-sm text-white/60">Desde</span>
                  <span className="block font-display text-4xl font-bold">
                    {fromPlan.price}
                    <span className="ml-1 text-sm font-normal text-white/60">{priceSuffix(fromPlan)}</span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    Ver planes y tarifas
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              ) : (
                <Link
                  href="/servicios"
                  className="group rounded-3xl border border-line bg-violet-soft/60 p-7 transition-colors hover:border-violet"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-violet">
                    Presupuesto a medida
                  </span>
                  <p className="mt-3 max-w-[240px] text-sm text-graphite">
                    Lo combinamos con nuestros servicios paquetizados según tu objetivo.
                  </p>
                  <span className="link-arrow mt-4">
                    Ver servicios paquetizados <span aria-hidden="true">→</span>
                  </span>
                </Link>
              )}
            </div>
          </Container>
        </section>

        <section className="py-20">
          <Container className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                Qué hacemos exactamente
              </h2>
              <p className="mt-5 max-w-xl text-graphite">{service.description}</p>

              <h3 className="mt-12 font-display text-lg font-semibold">
                Qué incluye
              </h3>
              <ul className="mt-5 space-y-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line p-8">
              <h3 className="font-display text-lg font-semibold">
                Para quién es
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-graphite">
                {service.idealFor}
              </p>

              <h3 className="mt-10 font-display text-lg font-semibold">
                Cómo lo trabajamos
              </h3>
              <div className="mt-5 space-y-6">
                {service.steps.map((step, i) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="font-display text-sm font-bold text-violet">
                      0{i + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-ink">
                        {step.title}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-graphite">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/proceso"
                className="mt-8 inline-block text-sm font-medium text-violet underline underline-offset-4"
              >
                Ver nuestro proceso completo →
              </Link>
            </div>
          </Container>
        </section>

        {category && (
          <section className="border-t border-line bg-[#F7F5FF] py-20">
            <Container>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                    Precios de {lower(service.title)} en Barcelona
                  </h2>
                  <p className="mt-4 text-graphite">
                    Planes con alcance y precio cerrados, sin IVA. Sabes qué contratas y
                    cuánto cuesta antes de empezar.
                  </p>
                </div>
                <Link href={`/servicios#${category.id}`} className="link-arrow">
                  Ver todos los planes <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="mt-10 space-y-6">
                {category.groups.map((group) => (
                  <PlanTable key={group.title} title={group.title} plans={group.plans} />
                ))}
                {category.callout && <Callout {...category.callout} />}
                {category.notes.length > 0 && (
                  <ul className="space-y-1.5 text-xs leading-relaxed text-graphite">
                    {category.notes.map((n) => (
                      <li key={n}>* {n}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Container>
          </section>
        )}

        <section className="border-t border-line py-20">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight md:text-3xl">
              {service.title} en Barcelona
            </h2>
            <div className="space-y-5 text-graphite">
              {service.local.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-t border-line py-20">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-balance font-display text-2xl font-bold tracking-tight md:text-3xl">
                Preguntas frecuentes sobre {lower(service.title)}
              </h2>
            </div>
            <Accordion items={faq} />
          </Container>
        </section>

        <section className="border-t border-line py-20">
          <Container>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Otros servicios que suelen combinarse con este
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/servicios/${s.slug}`}
                  className="group rounded-2xl border border-line p-6 transition-colors hover:border-violet hover:bg-violet-soft/60"
                >
                  <div className="text-violet">
                    <ServiceIcon slug={s.slug} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold">
                    {s.title}
                  </h3>
                  <span className="mt-3 inline-block text-xs font-medium text-violet opacity-0 transition-opacity group-hover:opacity-100">
                    Ver servicio →
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <CtaBanner
          eyebrow={service.title}
          title={
            <>
              ¿Empezamos<span className="text-violet-light">?</span>
            </>
          }
          text="Cuéntanos tu objetivo. Empezamos con una llamada de 30 minutos para entender tu negocio y decirte por dónde empezaríamos."
          primary={{ href: "/contacto", label: "Solicitar una propuesta" }}
          secondary={{ href: "/servicios", label: "Ver servicios y tarifas" }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            serviceType: service.title,
            description: service.description,
            url: `${siteUrl}/servicios/${service.slug}`,
            areaServed: [{ "@type": "City", name: "Barcelona" }, { "@type": "Country", name: "España" }],
            provider: { "@type": "ProfessionalService", name: "Dos Studio", url: siteUrl },
            ...(fromPlan && {
              offers: {
                "@type": "Offer",
                price: fromPlan.price.replace(/[^\d]/g, ""),
                priceCurrency: "EUR",
                url: `${siteUrl}/servicios#${category?.id}`,
              },
            }),
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
        <JsonLd
          data={breadcrumbJsonLd([
            ["Inicio", "/"],
            ["Servicios", "/servicios"],
            [service.title, `/servicios/${service.slug}`],
          ])}
        />
      </main>
      <Footer />
    </>
  );
}
