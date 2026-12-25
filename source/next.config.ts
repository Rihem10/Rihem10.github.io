import type { NextConfig } from "next";

// Export statique : le dossier "out" se publie tel quel sur GitHub Pages.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
