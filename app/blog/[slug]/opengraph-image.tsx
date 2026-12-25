import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { blogPosts, getPostBySlug } from "@/lib/blog";

export const alt = "Artículo del blog de Dos Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

/** Combinaciones de la paleta de marca, una por variante de artículo. */
const palettes = [
  { bg: "#14122A", shape: "#5430FF", accent: "#8C74FF", text: "#FFFFFF", muted: "rgba(255,255,255,0.6)" },
  { bg: "#5430FF", shape: "#1B0E66", accent: "#EDE9FF", text: "#FFFFFF", muted: "rgba(255,255,255,0.72)" },
  { bg: "#1B0E66", shape: "#5430FF", accent: "#8C74FF", text: "#FFFFFF", muted: "rgba(255,255,255,0.6)" },
];

/**
 * Portada de cada artículo (también imagen para redes): categoría, título y la
 * geometría de la marca (cuartos de círculo e isotipo) sobre la paleta corporativa.
 */
export default async function ArticleImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? "Blog de Dos Studio";
  const category = post?.category ?? "Blog";
  const p = palettes[(post?.variant ?? 0) % palettes.length];

  const [font, isotype] = await Promise.all([
    readFile(join(process.cwd(), "lib/fonts/SpaceGrotesk-Bold.ttf")),
    readFile(join(process.cwd(), "public/brand/isotype.png")),
  ]);
  const isotypeSrc = `data:image/png;base64,${isotype.toString("base64")}`;
  const titleSize = title.length > 70 ? 54 : title.length > 52 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: p.bg,
          fontFamily: "Space Grotesk",
          overflow: "hidden",
        }}
      >
        {/* Cuartos de círculo de la marca */}
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -40,
            width: 360,
            height: 360,
            background: p.shape,
            borderBottomLeftRadius: 360,
            opacity: 0.9,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: -120,
            width: 240,
            height: 240,
            background: p.accent,
            borderTopLeftRadius: 240,
            opacity: 0.35,
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                color: p.accent,
                fontSize: 24,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              {category}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 900,
              color: p.text,
              fontSize: titleSize,
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 18,
                background: "#FFFFFF",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={isotypeSrc} width={30} height={34} alt="" />
            </div>
            <div style={{ display: "flex", color: p.text, fontSize: 30 }}>Dos Studio</div>
            <div style={{ display: "flex", color: p.muted, fontSize: 24, marginLeft: 8 }}>
              dosstudiomarketing.com
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Space Grotesk", data: font, weight: 700, style: "normal" }],
    }
  );
}
