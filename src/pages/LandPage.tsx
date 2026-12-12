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

export function LandPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [propertyType, setPropertyType] = useState("All");
  const [naStatus, setNaStatus] = useState("Any");
  const [ownership, setOwnership] = useState("Any");
  const [budget, setBudget] = useState(searchParams.get("budget") || "Any");

  const { data: allLand = [], isLoading } = useQuery({
    queryKey: ['properties', 'land'],
    queryFn: () => getPropertiesByCategory('land')
  });

  const filteredListings = useMemo(() => {
    return allLand.filter((listing) => {
      // Search
      if (search) {
        const query = search.toLowerCase();
        const matchesTitle = listing.title.toLowerCase().includes(query);
        const matchesLoc = listing.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLoc) return false;
      }
      
      const isNA = listing.specs.some(s => s.toLowerCase().includes("na plot"));
      
      // Property Type
      if (propertyType !== "All") {
        if (propertyType === "Plot" && listing.type !== "Land") return false;
        if (propertyType === "Farm Land" && listing.type !== "Farm Land") return false;
      }
      
      // NA Status
      if (naStatus !== "Any") {
        if (naStatus === "NA" && !isNA) return false;
        if (naStatus === "Non-NA" && isNA) return false;
      }
      
      // Ownership
      if (ownership !== "Any") {
        const term = ownership.toLowerCase();
        let hasTerm = listing.specs.some(s => s.toLowerCase().includes(term)) || listing.title.toLowerCase().includes(term);
        if (term === 'agricultural' && listing.title.toLowerCase().includes('farm')) hasTerm = true;
        if (!hasTerm) return false;
      }
      
      // Budget
      if (budget !== "Any") {
        const price = parsePrice(listing.price);
        if (price > BUDGET_LIMITS[budget]) return false;
      }
      
      return true;
    });
  }, [search, propertyType, naStatus, ownership, budget, allLand]);

  const sidebar = (
    <>
      <FilterGroup title="Property Type">
        {["All", "Plot", "Farm Land"].map((pt) => (
          <FilterRadio key={pt} label={pt} name="ptype" value={pt} checked={propertyType === pt} onChange={setPropertyType} />
        ))}
      </FilterGroup>
      <FilterGroup title="NA Status">
        {["Any", "NA", "Non-NA"].map((na) => (
          <FilterRadio key={na} label={na} name="naStatus" value={na} checked={naStatus === na} onChange={setNaStatus} />
        ))}
      </FilterGroup>
      <FilterGroup title="Ownership">
        {["Any", "Agricultural", "Residential", "Converted"].map((own) => (
          <FilterRadio key={own} label={own} name="ownership" value={own} checked={ownership === own} onChange={setOwnership} />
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
      {...PAGE_SEO.land}
      jsonLd={[breadcrumbs([["Home", "/"], ["Plots & Land", "/land"]]), ...(allLand.length ? [listingList(allLand)] : [])]}
    />
    <ListingPageLayout
      title="Plots & Land for Sale in Belgaum"
      subtitle="Residential NA plots and land in Belagavi, with layout plans and locations for every listing."
      sidebar={sidebar}
      onSearch={setSearch}
      initialSearch={search}
      footer={
        <section className="mt-16 max-w-3xl text-neutral-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-hive-ink">Buying a residential plot in Belgaum</h2>
          <p className="mt-3">
            Before paying an advance for any plot, check the NA conversion order, which authority approved the layout,
            the title and encumbrance certificate, and the site itself. Our{" "}
            <Link to="/guides/buying-a-plot-in-belgaum-checklist" className="underline underline-offset-4 text-hive-ink font-semibold">
              plot buying checklist
            </Link>{" "}
            walks through each step.
          </p>
          {allLand.length > 0 && (
            <>
              <h3 className="mt-8 text-lg font-bold text-hive-ink">Current plot locations</h3>
              <ul className="mt-3 space-y-2">
                {allLand.map((l) => (
                  <li key={l.id}>
                    <Link to={`/property/${l.slug || l.id}`} className="underline underline-offset-4 text-hive-ink">
                      {l.title}
                    </Link>{" "}
                    – {l.location}
                  </li>
                ))}
              </ul>
            </>
          )}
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
                No properties found matching your criteria. Try adjusting the filters.
              </div>
            )}
          </>
        )}
      </div>
    </ListingPageLayout>
    </>
  );
}
