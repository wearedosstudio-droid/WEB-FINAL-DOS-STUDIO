"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
};

const ALL = "Todos";

/** "Diseño web" → "diseno-web" (valor de ?categoria=) */
const toSlug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function Cover({ slug, eager = false }: { slug: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/blog/${slug}/opengraph-image`}
      alt=""
      width={1200}
      height={630}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

function Meta({ post }: { post: BlogCard }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-graphite">
      <span className="font-medium text-violet">{post.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readTime}</span>
    </div>
  );
}

/**
 * Listado del blog: artículo destacado (el más reciente) y filtro por categoría.
 * El HTML inicial incluye todos los artículos para que los buscadores los vean;
 * el filtro solo cambia qué tarjetas se muestran.
 */
export default function BlogList({ posts }: { posts: BlogCard[] }) {
  const categories = [ALL, ...Array.from(new Set(posts.map((p) => p.category)))];
  const [active, setActive] = useState(ALL);

  // Categoría compartible por URL: /blog?categoria=seo
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("categoria");
    const match = slug && categories.find((c) => toSlug(c) === slug);
    if (match) setActive(match);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choose(category: string) {
    setActive(category);
    const url = new URL(window.location.href);
    if (category === ALL) url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", toSlug(category));
    window.history.replaceState(null, "", url);
  }

  const [featured, ...rest] = posts;
  const showFeatured = active === ALL;
  const grid = showFeatured ? rest : posts.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filtrar artículos por categoría" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = c === ALL ? posts.length : posts.filter((p) => p.category === c).length;
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => choose(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                on ? "border-violet bg-violet text-white" : "border-line bg-paper text-ink hover:border-violet/50 hover:text-violet"
              }`}
            >
              {c} <span className={on ? "text-white/70" : "text-graphite"}>{count}</span>
            </button>
          );
        })}
      </div>

      {showFeatured && featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mt-12 grid items-center gap-8 rounded-[1.75rem] border border-line p-4 transition-colors hover:border-violet/40 md:grid-cols-[1.15fr_1fr] md:p-5"
        >
          <div className="aspect-[1200/630] overflow-hidden rounded-2xl">
            <Cover slug={featured.slug} eager />
          </div>
          <div className="px-2 pb-3 md:px-4 md:pb-0">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-violet">Lo más reciente</span>
            <div className="mt-4">
              <Meta post={featured} />
            </div>
            <h2 className="mt-3 text-balance font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 leading-relaxed text-graphite">{featured.excerpt}</p>
            <span className="link-arrow mt-6">
              Leer artículo <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      )}

      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <div className="aspect-[1200/630] overflow-hidden rounded-2xl">
              <Cover slug={post.slug} />
            </div>
            <div className="mt-4">
              <Meta post={post} />
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold leading-snug">{post.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
