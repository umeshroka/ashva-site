import { SERVICES } from "@/lib/services-data";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// ProfessionalService (a LocalBusiness subtype that doesn't require a
// street address — right here, since the business is deliberately not
// geographically scoped). No `founder` yet: that field wants a real name,
// which hasn't been supplied. No Review/AggregateRating: fabricating those
// is a manual-action risk, and there are no real reviews yet. No `email`
// either, by request — enquiries go through the quote form only, and an
// email address in structured data is itself a direct-contact surface
// (search engines / assistants can offer it as a "send email" action).
export function buildProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    description:
      "Odoo ERP implementation, customisation, training and support — with Big Four audit rigour and founder-led delivery.",
    url: SITE_URL,
    areaServed: "Worldwide",
    knowsAbout: [
      "Odoo",
      "ERP implementation",
      "business process mapping",
      "internal controls",
      "systems integration",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.tag,
        },
      })),
    },
  };
}
