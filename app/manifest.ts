import type { MetadataRoute } from "next";

// Web App Manifest — makes the app installable ("Add to Home Screen").
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anniversary",
    short_name: "Anniversary",
    description: "A little interactive page made with love.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fff5f7",
    theme_color: "#d6336c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
