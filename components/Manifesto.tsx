"use client";

import { useEffect, useRef, useState } from "react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import { siteUrl } from "@/lib/site";

/** Frases del vídeo, también como texto accesible e indexable. */
const script = [
  "Dos Studio. Agencia de marketing digital en Barcelona.",
  "No vendemos acciones sueltas. Diseñamos tu sistema digital.",
  "Estrategia. Web. SEO. Contenido. Datos.",
  "Todo trabajando como un solo sistema.",
  "Crecimiento como consecuencia, no casualidad.",
  "Dos socios. Precio cerrado.",
];

/**
 * Manifiesto en vídeo (motion graphics con la identidad de marca).
 * El póster se pinta siempre; el vídeo (≈300 KB) solo se carga cuando la
 * sección entra en pantalla, y se pausa al salir. Con "reducir movimiento"
 * no se reproduce solo.
 */
export default function Manifesto() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const portrait = window.matchMedia("(max-width: 767px)").matches;
    const base = `/video/manifiesto-${portrait ? "4x5" : "16x9"}`;
    let loaded = false;

    const load = () => {
      if (loaded) return;
      loaded = true;
      const webm = video.canPlayType('video/webm; codecs="vp9"');
      video.src = `${base}.${webm ? "webm" : "mp4"}`;
    };

    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          if (!video.dataset.userPaused) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      if (!video.src) {
        const portrait = window.matchMedia("(max-width: 767px)").matches;
        video.src = `/video/manifiesto-${portrait ? "4x5" : "16x9"}.mp4`;
      }
      delete video.dataset.userPaused;
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      video.dataset.userPaused = "1";
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <section aria-labelledby="manifiesto-titulo" className="pt-16 md:pt-24">
      <Container>
        <Reveal>
          <h2 id="manifiesto-titulo" className="eyebrow">
            Nuestro manifiesto
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-midnight md:aspect-video">
            <picture>
              <source media="(min-width: 768px)" srcSet="/video/manifiesto-16x9.jpg" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/video/manifiesto-4x5.jpg"
                alt=""
                width={1080}
                height={1350}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>

            <video
              ref={ref}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                playing || userPaused ? "opacity-100" : "opacity-0"
              }`}
            />

            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pausar el vídeo del manifiesto" : "Reproducir el vídeo del manifiesto"}
              className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:bottom-6 md:right-6"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5Z" />
                </svg>
              )}
            </button>
          </div>
        </Reveal>

        <p className="sr-only">{script.join(" ")}</p>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: "Manifiesto de Dos Studio",
              description: script.join(" "),
              thumbnailUrl: [`${siteUrl}/video/manifiesto-16x9.jpg`],
              contentUrl: `${siteUrl}/video/manifiesto-16x9.mp4`,
              uploadDate: "2026-12-20",
              duration: "PT20S",
              publisher: { "@type": "Organization", name: "Dos Studio", url: siteUrl },
            }),
          }}
        />
      </Container>
    </section>
  );
}
