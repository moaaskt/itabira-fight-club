import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/LandingPage";
import { DemoLandingPopupOverlay } from "@/components/painel-demo/DemoLandingPopupOverlay";
import { seo, siteConfig } from "@/content/site";

const canonicalUrl = `${seo.siteUrl}/`;
const ogImageUrl = `${seo.siteUrl}/og-meu-treino-diario.jpg`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "SportsActivityLocation"],
  name: siteConfig.fullName,
  url: canonicalUrl,
  description: seo.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.street}, ${siteConfig.address.neighborhood}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    ...(siteConfig.address.postalCode ? { postalCode: siteConfig.address.postalCode } : {}),
    addressCountry: "BR",
  },
  sameAs: [siteConfig.instagramUrl],
};

function LandingRouteComponent() {
  return (
    <>
      <LandingPage />
      {import.meta.env.DEV ? <DemoLandingPopupOverlay /> : null}
    </>
  );
}

export const Route = createFileRoute("/")({
  component: LandingRouteComponent,
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
});
