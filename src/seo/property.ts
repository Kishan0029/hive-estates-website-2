/** Per-listing title, description and image alt text, derived from database fields. */
import type { Listing } from "../lib/api";
import { SITE_NAME } from "./site";

export function propertyTitle(listing: Listing) {
  const needsCity = !/belgaum|belagavi/i.test(listing.title);
  return `${listing.title}${needsCity ? ", Belgaum" : ""} | ${SITE_NAME}`;
}

function typeLabel(listing: Listing) {
  if (listing.type === "Apartment") return "Flat";
  if (listing.type === "Bungalow") return "House";
  if (listing.type === "Farm Land") return "Farm land";
  return listing.raw?.na_status === "NA" ? "NA plot" : "Plot";
}

function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.–-]+$/, "")}…`;
}

export function propertyDescription(listing: Listing) {
  const raw = listing.raw || {};
  const where = raw.address_line ? `${raw.address_line}, Belgaum (Belagavi)` : "Belgaum (Belagavi)";
  const price = raw.price_on_request ? "Price on request." : `Price ${listing.price}.`;
  const size = raw.area_sqft ? ` ${raw.area_sqft} sq.ft.` : "";
  return truncate(`${typeLabel(listing)} for sale at ${where}.${size} ${price} ${listing.description || ""}`.trim(), 158);
}

export const listingAlt = (listing: Listing) => `${listing.title} – ${listing.location}`;
