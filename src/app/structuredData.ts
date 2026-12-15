import { COMPANY, SITE_URL, SOCIAL_LINKS } from "@/shared/config/links";
import { AVAILABLE_STORES, type StoreKey } from "@/shared/config/stores";

const OPERATING_SYSTEM: Record<StoreKey, string> = { play: "Android", apple: "iOS" };

const COMPANY_ID = `${COMPANY.url}#organization`;

export const structuredData = (description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": COMPANY_ID, name: COMPANY.name, url: COMPANY.url },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: "SilenDot",
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": COMPANY_ID },
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}#app`,
      name: "SilenDot",
      url: SITE_URL,
      description,
      image: `${SITE_URL}og-image.png`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: AVAILABLE_STORES.map((s) => OPERATING_SYSTEM[s.key]).join(", "),
      installUrl: AVAILABLE_STORES.map((s) => s.url),
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      sameAs: Object.values(SOCIAL_LINKS),
      publisher: { "@id": COMPANY_ID },
    },
  ],
});
