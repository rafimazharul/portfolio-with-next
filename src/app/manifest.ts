import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandTitle} | ${SITE_CONFIG.name}`,
    short_name: SITE_CONFIG.brandTitle,
    description: SITE_CONFIG.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#FF4C4C",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
