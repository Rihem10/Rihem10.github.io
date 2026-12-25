import type { Metadata } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/inter/wght.css";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rihem10.github.io"),
  title: "Rihem Ben Othmen, industrial engineering and supply chain",
  description:
    "Portfolio of Rihem Ben Othmen, industrial engineering student at ENIB: supply chain, ERP and data.",
  icons: { icon: "/fourmi.svg" },
  alternates: { canonical: "/en/", languages: { fr: "/", en: "/en/" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
