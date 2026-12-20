import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AbstractVisual from "@/components/ui/AbstractVisual";
import JsonLd, { breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { blogPosts, getPostBySlug, type ContentBlock } from "@/lib/blog";
import { fitDescription, ogImages, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);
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
      images: ogImages,
    },
  };
}

function Block({ block }: { block: ContentBlock }) {
  if (typeof block === "string") {
    return <p className="text-[1.05rem] leading-relaxed text-ink">{block}</p>;
  }
  if (block.type === "h2") {
    return <h2 className="!mt-12 font-display text-2xl font-bold tracking-tight">{block.text}</h2>;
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

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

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
            <div className="mx-auto aspect-[16/7] max-w-3xl overflow-hidden rounded-2xl">
              <AbstractVisual variant={post.variant} />
            </div>

            <div className="mx-auto mt-12 max-w-2xl space-y-6">
              {post.content.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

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
                  <div className="aspect-[16/9] overflow-hidden rounded-2xl">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <AbstractVisual variant={p.variant} />
                    </div>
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
            image: `${siteUrl}/opengraph-image`,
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
