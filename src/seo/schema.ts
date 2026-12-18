/**
 * schema.org builders. Only facts from the database or confirmed by the business go here:
 * no email, opening hours, ratings or reviews until those are confirmed.
 */
import type { Listing } from "../lib/api";
import { absoluteUrl, BUSINESS, SITE_NAME, SITE_URL } from "./site";

const CITY = { "@type": "City", name: "Belagavi", alternateName: "Belgaum" };
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const organization = () => ({
  "@type": "RealEstateAgent",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl("/favicon-192x192.png"),
  image: absoluteUrl("/og-image.jpg"),
  telephone: BUSINESS.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.postalCode,
    addressCountry: "IN",
  },
  description: "Real estate platform for plots, land and homes in Belgaum (Belagavi), Karnataka.",
  areaServed: CITY,
});

export const website = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: ["Hive Estates Belgaum", "Hive Estates Belagavi"],
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
});

export const breadcrumbs = (items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const listingList = (listings: Listing[]) => ({
  "@type": "ItemList",
  itemListElement: listings.map((l, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: l.title,
    url: absoluteUrl(`/property/${l.slug || l.id}`),
  })),
});

export function realEstateListing(listing: Listing) {
  const raw = listing.raw || {};
  const url = absoluteUrl(`/property/${listing.slug || listing.id}`);
  const aboutType = listing.type === "Apartment" ? "Apartment" : listing.type === "Bungalow" ? "House" : "Place";

  return {
    "@type": "RealEstateListing",
    "@id": `${url}#listing`,
    url,
    name: listing.title,
    ...(listing.description ? { description: listing.description } : {}),
    image: (listing.images || [listing.image]).map(absoluteUrl),
    ...(raw.created_at ? { datePosted: raw.created_at } : {}),
    ...(raw.updated_at ? { dateModified: raw.updated_at } : {}),
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID },
    about: {
      "@type": aboutType,
      name: listing.title,
      address: {
        "@type": "PostalAddress",
        ...(raw.address_line ? { streetAddress: raw.address_line } : {}),
        addressLocality: raw.city || "Belagavi",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    // "Price on Request" listings get no Offer: an Offer without a price is invalid.
    ...(!raw.price_on_request && raw.price > 0
      ? { offers: { "@type": "Offer", price: raw.price, priceCurrency: "INR", url, seller: { "@id": ORG_ID } } }
      : {}),
  };
}
