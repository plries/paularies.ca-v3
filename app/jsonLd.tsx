import { SITE } from "./metadata";

const PERSON_ID = `${SITE.URL}/#person`;
const WEBSITE_ID = `${SITE.URL}/#website`;

export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Paul Aries",
      alternateName: "plries",
      url: SITE.URL,
      image: `${SITE.URL}/images/me.jpg`,
      description: SITE.DESCRIPTION,
      jobTitle: "Software Developer",
      worksFor: {
        "@type": "Organization",
        name: "Simuhealth",
        url: "https://simu.health",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vancouver",
        addressRegion: "BC",
        addressCountry: "CA",
      },
      knowsAbout: [
        "Web Development",
        "Design Engineering",
        "UI Design",
        "Graphic Design",
        "DJing",
      ],
      sameAs: SITE.SOCIALS,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE.NAME,
      url: SITE.URL,
      description: SITE.DESCRIPTION,
      inLanguage: "en-CA",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
    },
  ],
};

export const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
    }}
  />
);
