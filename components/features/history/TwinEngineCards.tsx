"use client";

import { useState } from "react";
import { Mountain, Waves, Trees, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

type Reason = { id: string; icon: LucideIcon; title: { es: string; en: string }; text: { es: string; en: string } };

// General aviation facts, not claims about the J.L. Tucker itself.
const REASONS: Reason[] = [
  {
    id: "jungle",
    icon: Trees,
    title: { es: "Sobre la selva", en: "Over jungle" },
    text: {
      es: "Si un motor falla, el otro permite seguir volando hasta una pista en vez de buscar un claro entre los árboles.",
      en: "If one engine fails, the other lets the aircraft keep flying to a runway instead of looking for a gap in the trees.",
    },
  },
  {
    id: "sea",
    icon: Waves,
    title: { es: "Sobre el mar", en: "Over the sea" },
    text: {
      es: "Entre islas no hay dónde aterrizar. Un segundo motor da margen para cruzar tramos largos de agua.",
      en: "Between islands there is nowhere to land. A second engine gives margin to cross long stretches of water.",
    },
  },
  {
    id: "load",
    icon: Mountain,
    title: { es: "Con más carga", en: "With more load" },
    text: {
      es: "Más potencia significa llevar más personas, equipos médicos o suministros en un solo viaje.",
      en: "More power means carrying more people, medical equipment or supplies in a single trip.",
    },
  },
];

/** Tap-to-reveal cards on why a second engine matters. */
export function TwinEngineCards() {
  const { lang } = useTranslation();
  const es = lang === "es";
  const [openIds, setOpenIds] = useState<string[]>([]);
  const toggle = (id: string) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {REASONS.map(({ id, icon: Icon, title, text }) => {
        const open = openIds.includes(id);
        return (
          <button
            key={id}
            type="button"
            onClick={() => toggle(id)}
            aria-expanded={open}
            className={`flex min-h-[13rem] flex-col rounded-[20px] p-6 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              open ? "bg-primary text-white" : "bg-paper text-primary hover:bg-paper-deep"
            }`}
          >
            <Icon className={`size-7 ${open ? "text-highlight" : "text-accent"}`} aria-hidden="true" />
            <span className="mt-4 font-display text-2xl font-normal tracking-tight">{title[lang]}</span>
            {open ? (
              <span className="animate-rise mt-3 leading-relaxed text-white/85">{text[lang]}</span>
            ) : (
              <span className="mt-auto pt-4 text-sm font-semibold text-primary/65">{es ? "Tocá para ver" : "Tap to see"}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
