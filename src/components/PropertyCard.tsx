import { Link } from "react-router-dom";
import type { Listing } from "../lib/api";

interface PropertyCardProps {
  listing: Listing;
  /** Set true for carousel cards (fixed width, snap-aligned) */
  carousel?: boolean;
}

export function PropertyCard({ listing, carousel = false }: PropertyCardProps) {
  const cardClass = carousel
    ? "snap-start shrink-0 w-[calc(100vw-40px)] sm:w-[340px] lg:w-[calc(33.3333%-16px)] h-full"
    : "h-full";

  return (
    <div className={cardClass}>
      <Link
        to={`/property/${listing.slug || listing.id}`}
        className="group flex flex-col h-full bg-white rounded-[24px] border border-neutral-200/70 overflow-hidden transition-all duration-500 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.18)] hover:-translate-y-1"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <img
            alt={`${listing.title} – ${listing.location}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
            src={listing.image}
          />
        </div>
        <div className="p-6 flex flex-col gap-2 flex-grow">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {listing.verified && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-hive-green/10 px-3 py-1 text-xs font-bold text-hive-green ring-1 ring-hive-green/20">
                Hive Verified
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-neutral-900 text-white text-[11px] font-semibold px-3 py-1">
              {listing.type}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-hive-ink leading-snug">
            {listing.title}
          </h3>
          <p className="text-sm font-medium text-neutral-500">{listing.location}</p>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold text-neutral-700">
              {listing.price}
            </span>
          </div>
          <div className="mt-3 pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600">
            {listing.specs.map((spec) => (
              <span key={spec} className="font-medium">
                {spec}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
