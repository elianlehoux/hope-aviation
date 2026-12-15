import type { Metadata } from "next";

// Draft section: kept out of search engines until it is agreed with PUC.
export const metadata: Metadata = {
  title: "Historia",
  description:
    "Historias de la aviación misionera adventista, en una sección propuesta junto al museo de aviación de Pacific Union College.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
