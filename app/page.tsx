import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import ValueProposition from "@/components/ValueProposition";
import Problems from "@/components/Problems";
import AnswerBlock from "@/components/AnswerBlock";
import ToolsSection from "@/components/ToolsSection";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Differentiators from "@/components/Differentiators";
import FaqSection from "@/components/FaqSection";
import ExploreCards from "@/components/ExploreCards";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import { generalFaq } from "@/lib/faq";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Manifesto />
        <ValueProposition />
        <AnswerBlock
          eyebrow="Qué hacemos"
          question="¿Qué hace una agencia de marketing digital como Dos Studio?"
          answer="Una agencia de marketing digital diseña y pone en marcha lo que una empresa necesita para conseguir clientes en internet: estrategia, página web, SEO, redes sociales, contenido y medición. En Dos Studio, desde Barcelona, lo trabajamos como un solo sistema, con dos socios al frente de cada proyecto y servicios con precio y alcance cerrados antes de empezar."
          links={[
            { href: "/servicios", label: "Servicios y tarifas" },
            { href: "/proceso", label: "Cómo trabajamos" },
          ]}
          className="!pt-4 md:!pt-6"
        />
        <Problems />
        <div className="h-3 md:h-4" />
        <About />
        <Process />
        <Services />
        <ToolsSection className="border-t border-line" />
        <Differentiators />
        <FaqSection />
        <ExploreCards />
        <CtaBanner />
        <FaqJsonLd />
      </main>
      <Footer />
    </>
  );
}
