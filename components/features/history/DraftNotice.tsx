"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

/** Visible banner: this section is a draft proposal, not an agreed partnership. */
export function DraftNotice({ className = "" }: { className?: string }) {
  const { lang } = useTranslation();
  const es = lang === "es";
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-[20px] border border-highlight/60 bg-highlight/15 px-5 py-4 text-sm leading-relaxed text-primary ${className}`}
    >
      <Info className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
      <p>
        {es
          ? "Borrador de propuesta: el contenido está sujeto a revisión con Pacific Union College y las fotos son provisorias."
          : "Draft proposal: content is subject to review with Pacific Union College and photos are placeholders."}
      </p>
    </div>
  );
}
