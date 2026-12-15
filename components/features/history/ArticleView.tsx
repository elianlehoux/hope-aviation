"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ListChecks } from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { useTranslation } from "@/lib/i18n/context";
import {
  CHARLIE_PLACES,
  CHARLIE_TIMELINE,
  HISTORY_ARTICLES,
  MISSION_PLACES,
  getHistoryArticle,
  type HistoryArticleSlug,
} from "@/content/historia/articles";
import { DraftNotice } from "./DraftNotice";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { CharlieTimeline } from "./CharlieTimeline";
import { PlacesGlobe } from "./PlacesGlobe";
import { BeforeAfter } from "./BeforeAfter";
import { TwinEngineCards } from "./TwinEngineCards";
import { ArticleCard } from "./ArticleCard";

function Interactive({ slug }: { slug: HistoryArticleSlug }) {
  const { lang } = useTranslation();
  const es = lang === "es";
  switch (slug) {
    case "charlie":
      return (
        <div className="space-y-8">
          <CharlieTimeline stops={CHARLIE_TIMELINE} />
          <PlacesGlobe places={CHARLIE_PLACES} heading={es ? "Dónde voló Charlie" : "Where Charlie flew"} />
        </div>
      );
    case "jl-tucker":
      return <BeforeAfter />;
    case "mapa":
      return <PlacesGlobe places={MISSION_PLACES} heading={es ? "Elegí un lugar" : "Choose a place"} />;
  }
}

/** Full article page: header, intro, interactive block, outro and open questions. */
export function ArticleView({ slug }: { slug: HistoryArticleSlug }) {
  const { lang } = useTranslation();
  const es = lang === "es";
  const article = getHistoryArticle(slug);
  if (!article) return null;
  const others = HISTORY_ARTICLES.filter((a) => a.slug !== slug);

  return (
    <>
      <Navbar overlay />
      <main className="bg-white text-primary">
        <section className="relative isolate overflow-hidden bg-primary text-white">
          <Image
            src="/images/landing/cessna-sky.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,38,62,0.6)_0%,rgba(0,38,62,0.9)_100%)]" />
          <div className="mx-auto max-w-4xl px-4 pb-16 pt-36 sm:px-6 md:pb-20 lg:px-8">
            <Link href="/historia" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {es ? "Historia" : "History"}
            </Link>
            <p className="animate-rise mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-highlight">
              {article.kicker[lang]}
            </p>
            <h1 className="animate-rise mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-light leading-[0.98] tracking-[-0.035em]">
              {article.title[lang]}
            </h1>
            <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/85" style={{ animationDelay: "120ms" }}>
              {article.summary[lang]}
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            <DraftNotice />
            <PhotoPlaceholder className="aspect-[16/9]" />
            <div className="space-y-5 text-lg leading-relaxed text-primary/80">
              {article.intro.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>
            <Interactive slug={slug} />
            {slug === "jl-tucker" && (
              <div className="space-y-6">
                {article.outro.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-primary/80">{p[lang]}</p>
                ))}
                <TwinEngineCards />
              </div>
            )}
            {slug !== "jl-tucker" && (
              <div className="space-y-5 text-lg leading-relaxed text-primary/80">
                {article.outro.map((p, i) => (
                  <p key={i}>{p[lang]}</p>
                ))}
              </div>
            )}

            <aside className="rounded-[20px] border border-primary/10 p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-normal text-primary">
                <ListChecks className="size-5 text-accent" aria-hidden="true" />
                {es ? "Para confirmar con el museo" : "To confirm with the museum"}
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-primary/75">
                {article.toConfirm.map((item, i) => (
                  <li key={i}>{item[lang]}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-light tracking-tight md:text-4xl">
                {es ? "Seguí leyendo" : "Keep reading"}
              </h2>
              <Link href="/historia" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                {es ? "Todas las historias" : "All stories"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
