"use client";

import { Plane } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

/** Dashed frame that stands in for a museum photo until PUC provides one. */
export function PhotoPlaceholder({
  label,
  className = "",
  tone = "light",
}: {
  label?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const { lang } = useTranslation();
  const es = lang === "es";
  const dark = tone === "dark";
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed p-6 text-center ${
        dark ? "border-white/30 bg-white/5 text-white/70" : "border-primary/20 bg-paper-deep text-primary/65"
      } ${className}`}
    >
      <Plane className="size-8" aria-hidden="true" />
      <p className="max-w-[24ch] text-sm leading-snug">
        {label ?? (es ? "Foto del museo de PUC, a confirmar" : "Photo from PUC's museum, to be confirmed")}
      </p>
    </div>
  );
}
