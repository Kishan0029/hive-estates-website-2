/**
 * Keyword-to-page map for static routes (see docs/seo/SEO-REPORT.md).
 * One primary intent per URL; "Belgaum" leads because it is the spelling searchers use,
 * "Belagavi" (the official name) is carried alongside.
 */
import { BUSINESS } from "./site";

export const PAGE_SEO = {
  home: {
    path: "/",
    title: "Plots & Property in Belgaum (Belagavi) | Hive Estates",
    description:
      "Hive Estates is a real estate platform in Belgaum (Belagavi) for residential NA plots, land and homes. See current layouts and locations, and ask for a site visit.",
  },
  land: {
    path: "/land",
    title: "Plots for Sale in Belgaum – NA Layouts | Hive Estates",
    description:
      "Residential NA plots and land for sale in Belgaum (Belagavi), with layout plans, locations and stated approvals. Ask for a callback or site visit.",
  },
  apartments: {
    path: "/apartments",
    title: "Flats, Apartments & Houses in Belgaum | Hive Estates",
    description:
      "Flats, apartments, houses and villas for sale in Belgaum (Belagavi). Check what is listed now, what to verify before buying, or tell us what you are looking for.",
  },
  about: {
    path: "/about",
    title: "About Hive Estates – Belgaum (Belagavi) Real Estate",
    description:
      "About Hive Estates, a Belgaum (Belagavi) real estate platform, and how the Hive Verified check on documents, site and price works.",
  },
  contact: {
    path: "/contact",
    title: "Contact Hive Estates, Belgaum | Enquiries & Site Visits",
    description:
      `Contact Hive Estates, ${BUSINESS.street}, Belgaum (Belagavi). Call ${BUSINESS.phoneDisplay} about plots, land and homes, or arrange a site visit.`,
  },
  postProperty: {
    path: "/post-property",
    title: "Sell Your Property in Belgaum | Hive Estates",
    description:
      "List your plot, flat or house in Belgaum (Belagavi) for sale with Hive Estates. See who can list and which documents to keep ready.",
  },
  guides: {
    path: "/guides",
    title: "Belgaum Property Buying Guides | Hive Estates",
    description:
      "Practical guides for buying a plot or home in Belgaum (Belagavi): document checks, layout approvals and how plot locations compare.",
  },
};
