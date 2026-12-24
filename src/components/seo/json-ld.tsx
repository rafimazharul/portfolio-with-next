import { SITE_CONFIG } from "@/lib/site";

export function JsonLd() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    alternateName: [SITE_CONFIG.shortName, SITE_CONFIG.brandTitle],
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/og-image.png`,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: SITE_CONFIG.role,
    description: SITE_CONFIG.seo.description,
    sameAs: [
      SITE_CONFIG.social.github,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.x,
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Web Development",
      "Frontend Development",
      "MERN Stack",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandTitle,
    alternateName: "Rafi portfolio",
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.seo.description,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
