/** Single source of truth for the production origin used in canonicals, sitemap and schema. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://www.hiveestates.in").replace(/\/+$/, "");
export const SITE_NAME = "Hive Estates";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

/** Confirmed by the business. Used on the site and in structured data. */
export const BUSINESS = {
  phone: "+919535745513",
  phoneDisplay: "+91 95357 45513",
  street: "1st Main Road, Tilakwadi",
  city: "Belagavi",
  region: "Karnataka",
  postalCode: "590006",
};

export const absoluteUrl = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl)
    ? pathOrUrl
    : `${SITE_URL}${encodeURI(pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`)}`;
