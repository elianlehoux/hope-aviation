"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/context";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

/** Before/after slider. Both sides are placeholders until the museum sends photos. */
export function BeforeAfter() {
  const { lang } = useTranslation();
  const es = lang === "es";
  const [position, setPosition] = useState(50);

  return (
    <div className="rounded-[24px] bg-paper p-4 md:p-6">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
        <PhotoPlaceholder
          className="absolute inset-0 rounded-none border-0 bg-paper-deep"
          label={es ? "Después: el Aztec restaurado (foto a confirmar)" : "After: the restored Aztec (photo to be confirmed)"}
        />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <PhotoPlaceholder
            tone="dark"
            className="absolute inset-0 rounded-none border-0 bg-primary"
            label={es ? "Antes: el Aztec al llegar al museo (foto a confirmar)" : "Before: the Aztec on arrival at the museum (photo to be confirmed)"}
          />
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-highlight"
          style={{ left: `${position}%` }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
          {es ? "Antes" : "Before"}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
          {es ? "Después" : "After"}
        </span>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">{es ? "Comparar antes y después" : "Compare before and after"}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </label>
    </div>
  );
}
