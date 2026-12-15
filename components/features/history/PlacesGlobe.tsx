"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";
import type { GlobePlace } from "@/content/historia/articles";

// cobe needs the browser canvas, so the globe only renders on the client.
const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), {
  ssr: false,
  loading: () => <div className="aspect-square w-full rounded-full bg-primary/40" />,
});

/** Place list that turns the globe to the selected place and explains it. */
export function PlacesGlobe({ places, heading }: { places: GlobePlace[]; heading?: string }) {
  const { lang } = useTranslation();
  const [selectedId, setSelectedId] = useState(places[0]?.id);
  const selected = places.find((p) => p.id === selectedId) ?? places[0];

  // Stable marker list so the globe is not recreated on every selection.
  const markers = useMemo(
    () => places.map((p) => ({ location: p.location, size: 0.07 })),
    [places],
  );

  return (
    <div className="grid items-center gap-10 overflow-hidden rounded-[24px] bg-primary p-6 text-white md:p-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-[440px]">
        <Globe markers={markers} focus={selected?.location ?? null} orbitLabel={null} />
      </div>
      <div>
        {heading && (
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-highlight">{heading}</p>
        )}
        <ul className="mt-4 flex flex-wrap gap-2">
          {places.map((place) => {
            const active = place.id === selected?.id;
            return (
              <li key={place.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(place.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight ${
                    active ? "bg-highlight text-primary" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <MapPin className="size-4" aria-hidden="true" />
                  {place.name[lang]}
                </button>
              </li>
            );
          })}
        </ul>
        {selected && (
          <div key={selected.id} aria-live="polite" className="animate-rise mt-8">
            <h3 className="font-display text-3xl font-light tracking-tight">{selected.name[lang]}</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/85">{selected.text[lang]}</p>
          </div>
        )}
      </div>
    </div>
  );
}
