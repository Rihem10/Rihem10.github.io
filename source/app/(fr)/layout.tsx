import type { Metadata } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/inter/wght.css";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rihem10.github.io"),
  title: "Rihem Ben Othmen, génie industriel et supply chain",
  description:
    "Portfolio de Rihem Ben Othmen, élève ingénieure en génie industriel à l’ENIB : supply chain, ERP et données.",
  icons: { icon: "/fourmi.svg" },
  alternates: { canonical: "/", languages: { fr: "/", en: "/en/" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
