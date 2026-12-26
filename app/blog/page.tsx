import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import BlogList, { type BlogCard } from "@/components/blog/BlogList";
import JsonLd from "@/components/seo/JsonLd";
import { postsByDate } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog de marketing digital",
  alternates: { canonical: "/blog" },
  description:
    "Notas prácticas sobre estrategia, SEO, diseño web y automatización, escritas por el equipo de Dos Studio.",
};

export default function BlogPage() {
  const cards: BlogCard[] = postsByDate.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.updated ?? p.date,
    readTime: p.readTime,
  }));

  return (
    <>
      <Header />
      <main id="contenido">
        <PageHero
          eyebrow="Blog"
          title={
            <>
              Ideas sobre marketing digital, <span className="text-violet-light">sin relleno.</span>
            </>
          }
          intro="Notas prácticas sobre estrategia, SEO, diseño y automatización, escritas por el mismo equipo que lleva las cuentas."
        />

        <section className="py-20">
          <Container>
            <BlogList posts={cards} />
          </Container>
        </section>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Blog de marketing digital de Dos Studio",
            url: `${siteUrl}/blog`,
            inLanguage: "es-ES",
            publisher: { "@type": "Organization", name: "Dos Studio", url: siteUrl },
            blogPost: postsByDate.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: `${siteUrl}/blog/${p.slug}`,
              datePublished: p.date,
              dateModified: p.updated ?? p.date,
              image: `${siteUrl}/blog/${p.slug}/opengraph-image`,
            })),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
