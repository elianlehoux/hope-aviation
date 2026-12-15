"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";
import type { HistoryArticle } from "@/content/historia/articles";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

/** Card linking to one history article. */
export function ArticleCard({ article }: { article: HistoryArticle }) {
  const { lang } = useTranslation();
  const es = lang === "es";
  return (
    <Link
      href={`/historia/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-primary/10 transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <PhotoPlaceholder className="aspect-[4/3] rounded-none border-0 border-b-2" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{article.kicker[lang]}</p>
        <h3 className="mt-2 font-display text-2xl font-normal leading-tight tracking-tight text-primary">
          {article.title[lang]}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-primary/75">{article.summary[lang]}</p>
        <div className="mt-6 flex items-center justify-between text-sm text-primary/65">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {article.readingMinutes} {es ? "min de lectura" : "min read"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            {es ? "Leer" : "Read"}
            <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
