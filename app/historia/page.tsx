"use client";

import Image from "next/image";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { useTranslation } from "@/lib/i18n/context";
import { HISTORY_ARTICLES } from "@/content/historia/articles";
import { ArticleCard } from "@/components/features/history/ArticleCard";
import { DraftNotice } from "@/components/features/history/DraftNotice";

/**
 * History index. Proposed joint section with the Adventist aviation museum at
 * Pacific Union College; nothing here claims an agreed partnership.
 */
export default function HistoryPage() {
  const { lang } = useTranslation();
  const es = lang === "es";

  return (
    <>
      <Navbar overlay />
      <main className="bg-white text-primary">
        <section className="relative isolate flex min-h-[min(80svh,48rem)] items-end overflow-hidden bg-primary text-white">
          <Image
            src="/images/landing/cessna-sky.webp"
            alt={es ? "Un avión pequeño en el cielo" : "A small plane in the sky"}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,38,62,0.55)_0%,rgba(0,38,62,0.2)_40%,rgba(0,38,62,0.85)_100%)]" />
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-40 sm:px-6 md:pb-20 lg:px-8">
            <p className="animate-rise text-xs font-semibold uppercase tracking-[0.14em] text-highlight">
              {es ? "Historia" : "History"}
            </p>
            <h1 className="animate-rise mt-3 max-w-[18ch] font-display text-[clamp(2.75rem,7vw,6rem)] font-light leading-[0.96] tracking-[-0.035em]">
              {es ? "Donde los caminos no llegan" : "Where roads can't reach"}
            </h1>
            <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl" style={{ animationDelay: "120ms" }}>
              {es
                ? "Historias de la aviación misionera adventista: los aviones, los lugares y las personas que llevaron ayuda a donde nadie más llegaba."
                : "Stories of Adventist mission aviation: the aircraft, the places and the people who carried help where no one else could reach."}
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <p className="reveal font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-[1.25] tracking-[-0.02em] lg:col-span-8">
              {es
                ? "Proponemos contar estas historias junto al museo de aviación misionera adventista de Pacific Union College, con artículos cortos, fotos del museo y partes que se pueden tocar y explorar."
                : "We propose telling these stories together with Pacific Union College's Adventist aviation mission museum, through short articles, museum photos and parts you can tap and explore."}
            </p>
            <div className="lg:col-span-4 lg:pt-2">
              <DraftNotice />
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-light tracking-tight md:text-4xl">
              {es ? "Primeras historias" : "First stories"}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {HISTORY_ARTICLES.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
