import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ListingPageLayout, FilterGroup, FilterRadio } from "../components/ListingPageLayout";
import { PropertyCard } from "../components/PropertyCard";
import { useQuery } from "@tanstack/react-query";
import { getPropertiesByCategory } from "../lib/api";
import { Seo } from "../seo/Seo";
import { PAGE_SEO } from "../seo/pages";
import { breadcrumbs, listingList } from "../seo/schema";

function parsePrice(priceStr: string) {
  const clean = priceStr.replace(/[^0-9.CrL]/g, "");
  if (clean.includes("Cr")) return parseFloat(clean) * 10000000;
  if (clean.includes("L")) return parseFloat(clean) * 100000;
  return parseFloat(clean) || 0;
}

const BUDGET_LIMITS: Record<string, number> = {
  "Any": Infinity,
  "Under ₹25 L": 2500000,
  "Under ₹50 L": 5000000,
  "Under ₹1 Cr": 10000000,
  "Under ₹2 Cr": 20000000,
  "Under ₹5 Cr": 50000000,
};

export function ApartmentsPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [propertyType, setPropertyType] = useState(searchParams.get("type") || "All");
  const [bhk, setBhk] = useState("Any");
  const [budget, setBudget] = useState(searchParams.get("budget") || "Any");

  const { data: allHomes = [], isLoading } = useQuery({
    queryKey: ['properties', 'home'],
    queryFn: () => getPropertiesByCategory('home')
  });

  const filteredListings = useMemo(() => {
    return allHomes.filter((listing) => {
      // Search
      if (search) {
        const query = search.toLowerCase();
        const matchesTitle = listing.title.toLowerCase().includes(query);
        const matchesLoc = listing.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLoc) return false;
      }
      // Property Type
      if (propertyType !== "All" && listing.type !== propertyType) {
        return false;
      }
      // BHK
      if (bhk !== "Any") {
        const targetBeds = bhk.charAt(0); // "1 BHK" -> "1"
        const hasBeds = listing.specs.some((spec) => spec.includes(`${targetBeds} Beds`));
        if (!hasBeds) return false;
      }
      // Budget
      if (budget !== "Any") {
        const price = parsePrice(listing.price);
        if (price > BUDGET_LIMITS[budget]) return false;
      }
      return true;
    });
  }, [search, propertyType, bhk, budget, allHomes]);

  const sidebar = (
    <>
      <FilterGroup title="Property Type">
        {["All", "Apartment", "Bungalow"].map((pt) => (
          <FilterRadio key={pt} label={pt} name="ptype" value={pt} checked={propertyType === pt} onChange={setPropertyType} />
        ))}
      </FilterGroup>
      <FilterGroup title="BHK">
        {["Any", "1 BHK", "2 BHK", "3 BHK", "4 BHK"].map((b) => (
          <FilterRadio key={b} label={b} name="bhk" value={b} checked={bhk === b} onChange={setBhk} />
        ))}
      </FilterGroup>
      <FilterGroup title="Max Budget">
        {["Any", "Under ₹25 L", "Under ₹50 L", "Under ₹1 Cr", "Under ₹2 Cr", "Under ₹5 Cr"].map((bg) => (
          <FilterRadio key={bg} label={bg} name="budget" value={bg} checked={budget === bg} onChange={setBudget} />
        ))}
      </FilterGroup>
    </>
  );

  return (
    <>
    <Seo
      {...PAGE_SEO.apartments}
      jsonLd={[
        breadcrumbs([["Home", "/"], ["Apartments & Houses", "/apartments"]]),
        ...(allHomes.length ? [listingList(allHomes)] : []),
      ]}
    />
    <ListingPageLayout
      title="Flats, Apartments & Houses in Belgaum"
      subtitle="Apartments, bungalows and villas for sale in Belagavi."
      sidebar={sidebar}
      onSearch={setSearch}
      initialSearch={search}
      footer={
        <section className="mt-16 max-w-3xl text-neutral-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-hive-ink">Buying a flat or house in Belgaum: what to ask for</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2">
            <li>The registered sale deed and an Encumbrance Certificate.</li>
            <li>The khata or e-khata and the latest property tax receipt.</li>
            <li>The approved building plan, plus occupancy and completion certificates where applicable.</li>
            <li>RERA registration details for projects that require it.</li>
          </ul>
          <p className="mt-4">
            Looking for something specific?{" "}
            <Link to="/contact" className="underline underline-offset-4 text-hive-ink font-semibold">Tell us your budget and locality</Link>,
            or browse <Link to="/land" className="underline underline-offset-4 text-hive-ink font-semibold">plots for sale in Belgaum</Link>.
          </p>
        </section>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-20 text-center text-neutral-500">
            Loading properties...
          </div>
        ) : (
          <>
            {filteredListings.map((listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
            {filteredListings.length === 0 && (
              <div className="col-span-full py-20 text-center text-neutral-500">
                {allHomes.length === 0
                  ? "No apartments or houses are listed right now."
                  : "No properties found matching your criteria. Try adjusting the filters."}
              </div>
            )}
          </>
        )}
      </div>
    </ListingPageLayout>
    </>
  );
}
