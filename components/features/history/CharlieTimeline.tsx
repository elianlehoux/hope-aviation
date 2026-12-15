"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/context";
import type { TimelineStop } from "@/content/historia/articles";

/** Clickable timeline: one stop open at a time. */
export function CharlieTimeline({ stops }: { stops: TimelineStop[] }) {
  const { lang } = useTranslation();
  const es = lang === "es";
  const [openId, setOpenId] = useState(stops[0]?.id);
  const open = stops.find((s) => s.id === openId) ?? stops[0];

  return (
    <div className="rounded-[24px] bg-paper p-6 md:p-10">
      <ol className="relative flex gap-2 overflow-x-auto pb-2 scrollbar-hide md:justify-between">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] h-px bg-primary/15" />
        {stops.map((stop) => {
          const active = stop.id === open?.id;
          return (
            <li key={stop.id} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setOpenId(stop.id)}
                aria-pressed={active}
                className="flex flex-col items-center gap-2 px-2 text-center focus-visible:outline-none"
              >
                <span
                  className={`flex size-10 items-center justify-center rounded-full border-2 transition ${
                    active ? "border-accent bg-accent" : "border-primary/25 bg-white hover:border-accent"
                  }`}
                >
                  <span className={`size-2.5 rounded-full ${active ? "bg-white" : "bg-primary/40"}`} />
                </span>
                <span className={`whitespace-nowrap text-sm font-semibold ${active ? "text-primary" : "text-primary/65"}`}>
                  {stop.when[lang]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {open && (
        <div key={open.id} aria-live="polite" className="animate-rise mt-8 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-3xl font-normal tracking-tight text-primary">{open.title[lang]}</h3>
            {open.pending && (
              <span className="rounded-full bg-highlight/25 px-3 py-1 text-xs font-semibold text-primary">
                {es ? "Fecha a confirmar" : "Date to be confirmed"}
              </span>
            )}
          </div>
          <p className="mt-3 text-lg leading-relaxed text-primary/75">{open.text[lang]}</p>
        </div>
      )}
    </div>
  );
}
