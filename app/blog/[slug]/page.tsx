import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import JsonLd, { breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { blogPosts, getPostBySlug, postsByDate, type ContentBlock } from "@/lib/blog";
import { getPlanByCode, priceSuffix } from "@/lib/portfolio";
import { fitDescription, siteUrl } from "@/lib/site";

/** "Qué determina el precio" → "que-determina-el-precio" (ancla del índice). */
function anchor(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    // Con la marca solo si cabe: Google corta los títulos a partir de unos 60 caracteres.
    title: {
      absolute:
        (post.seoTitle ?? post.title).length > 48
          ? post.seoTitle ?? post.title
          : `${post.seoTitle ?? post.title} · Dos Studio`,
    },
    description: fitDescription(post.excerpt),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

function Block({ block }: { block: ContentBlock }) {
  if (typeof block === "string") {
    return <p className="text-[1.05rem] leading-relaxed text-ink">{block}</p>;
  }
  if (block.type === "h2") {
    return (
      <h2 id={anchor(block.text)} className="!mt-12 scroll-mt-28 font-display text-2xl font-bold tracking-tight">
        {block.text}
      </h2>
    );
  }
  if (block.type === "answer") {
    return (
      <div className="rounded-2xl border border-violet/20 bg-violet-soft/60 p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet">Respuesta corta</p>
        <p className="mt-3 text-[1.05rem] font-medium leading-relaxed text-ink">{block.text}</p>
      </div>
    );
  }
  if (block.type === "table") {
    return (
      <div>
        {/* Escritorio: tabla */}
        <div className="hidden overflow-hidden rounded-2xl border border-line md:block">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-violet-soft/40 text-xs uppercase tracking-wider text-graphite">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row) => (
                <tr key={row[0]} className="align-top">
                  <th scope="row" className="px-5 py-4 font-semibold text-ink">{row[0]}</th>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="px-5 py-4 leading-relaxed text-graphite">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Móvil: una ficha por fila */}
        <div className="space-y-3 md:hidden">
          {block.rows.map((row) => (
            <div key={row[0]} className="rounded-2xl border border-line p-5">
              <p className="font-display text-base font-bold text-ink">{row[0]}</p>
              <dl className="mt-3 space-y-2 text-sm">
                {row.slice(1).map((cell, i) => (
                  <div key={i}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-violet">{block.head[i + 1]}</dt>
                    <dd className="mt-0.5 leading-relaxed text-graphite">{cell}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (block.type === "plans") {
    const plans = block.codes.map((code) => {
      const plan = getPlanByCode(code);
      if (!plan) throw new Error(`Plan ${code} no encontrado en el Portfolio`);
      return plan;
    });
    return (
      <div className="overflow-hidden rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{block.caption}</caption>
          <thead className="bg-violet-soft/40 text-xs uppercase tracking-wider text-graphite">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
              <th scope="col" className="px-5 py-3 font-semibold">Precio<span className="hidden md:inline"> (sin IVA)</span></th>
              <th scope="col" className="hidden px-5 py-3 font-semibold md:table-cell">Qué incluye</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {plans.map((plan) => (
              <tr key={plan.code} className="align-top">
                <th scope="row" className="px-5 py-4 font-semibold text-ink">
                  {plan.name}
                  <span className="mt-0.5 block font-mono text-[0.7rem] font-medium text-graphite">{plan.code}</span>
                  <span className="mt-2 block font-normal leading-relaxed text-graphite md:hidden">{plan.description}</span>
                </th>
                <td className="px-5 py-4 text-ink md:whitespace-nowrap">
                  <span className="font-display text-base font-bold">{plan.price}</span>{" "}
                  <span className="text-graphite">{priceSuffix(plan)}</span>
                  {plan.commitment !== "Sin compromiso" && plan.commitment !== "Mensual" && (
                    <span className="mt-0.5 block text-xs text-graphite">Compromiso: {plan.commitment}</span>
                  )}
                </td>
                <td className="hidden px-5 py-4 leading-relaxed text-graphite md:table-cell">{plan.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 text-[1.05rem] leading-relaxed text-ink">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="!mt-12 rounded-2xl bg-midnight p-7 text-white">
      <p className="leading-relaxed text-white/85">{block.text}</p>
      <Link href={block.href} className="btn-light mt-5">
        {block.label} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const toc = post.content.flatMap((b) => (typeof b !== "string" && b.type === "h2" ? [b.text] : []));

  const related = [
    ...postsByDate.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...postsByDate.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 2);

  return (
    <>
      <Header />
      <main id="contenido">
        <section className="border-b border-line py-16">
          <Container>
            <Link
              href="/blog"
              className="text-sm text-graphite transition-colors hover:text-ink"
            >
              ← Todos los artículos
            </Link>

            <div className="mt-8 max-w-2xl">
              <div className="flex items-center gap-3 text-xs text-graphite">
                <span className="font-medium text-violet">{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <h1 className="text-balance mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {post.title}
              </h1>
            </div>
          </Container>
        </section>

        <section className="py-16">
          <Container>
            {/* Portada generada con la marca (la misma imagen que se comparte en redes) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/blog/${post.slug}/opengraph-image`}
              alt=""
              width={1200}
              height={630}
              className="mx-auto aspect-[1200/630] w-full max-w-3xl rounded-2xl object-cover"
            />

            {toc.length > 2 && (
              <nav aria-label="En este artículo" className="mx-auto mt-10 max-w-2xl rounded-2xl border border-line p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet">En este artículo</p>
                <ol className="mt-4 space-y-2.5">
                  {toc.map((h, i) => (
                    <li key={h} className="flex gap-3 text-[0.95rem]">
                      <span className="font-mono text-xs leading-6 text-graphite">{String(i + 1).padStart(2, "0")}</span>
                      <a href={`#${anchor(h)}`} className="text-ink underline-offset-4 transition-colors hover:text-violet hover:underline">
                        {h}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="mx-auto mt-12 max-w-2xl space-y-6">
              {post.content.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            {post.faq && post.faq.length > 0 && (
              <div className="mx-auto mt-16 max-w-2xl">
                <h2 className="font-display text-2xl font-bold tracking-tight">Preguntas frecuentes</h2>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {post.faq.map((f) => (
                    <div key={f.question} className="py-6">
                      <h3 className="font-display text-lg font-semibold">{f.question}</h3>
                      <p className="mt-2 leading-relaxed text-graphite">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-line bg-violet-soft/60 p-8">
              <h2 className="font-display text-lg font-semibold">
                ¿Quieres que lo trabajemos en tu marca?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-graphite">
                Hablemos de tu caso específico y te decimos qué tendría
                sentido aplicar primero.
              </p>
              <Link
                href="/contacto"
                className="mt-5 inline-block rounded-full bg-violet px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-deep"
              >
                Agendar una llamada
              </Link>
            </div>
          </Container>
        </section>

        <section className="border-t border-line py-20">
          <Container>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Sigue leyendo
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                  <div className="aspect-[1200/630] overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/blog/${p.slug}/opengraph-image`}
                      alt=""
                      width={1200}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 inline-block text-xs font-medium text-violet">
                    {p.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </Container>
        </section>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            image: `${siteUrl}/blog/${post.slug}/opengraph-image`,
            inLanguage: "es-ES",
            mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
            author: { "@type": "Organization", name: "Dos Studio", url: siteUrl },
            publisher: {
              "@type": "Organization",
              name: "Dos Studio",
              logo: { "@type": "ImageObject", url: `${siteUrl}/brand/isotype.png` },
            },
          }}
        />
        {post.faq && post.faq.length > 0 && (
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faq.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }}
          />
        )}
        <JsonLd
          data={breadcrumbJsonLd([
            ["Inicio", "/"],
            ["Blog", "/blog"],
            [post.title, `/blog/${post.slug}`],
          ])}
        />
      </main>
      <Footer />
    </>
  );
}
