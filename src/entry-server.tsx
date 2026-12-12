/** Build-time rendering of public routes, used only by scripts/prerender.mjs. */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { dehydrate, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppRoutes } from "./App";
import { GUIDES } from "./content/guides";
import { getPublicProperties, type Listing } from "./lib/api";
import { renderHead, type SeoProps } from "./seo/head";
import { PAGE_SEO } from "./seo/pages";
import { SeoCollector } from "./seo/Seo";

export { SITE_URL } from "./seo/site";
export const loadListings = getPublicProperties;

const isLand = (l: Listing) => l.raw?.property_type === "plot" || l.raw?.property_type === "farmland";
const isHome = (l: Listing) => l.raw?.property_type === "villa" || l.raw?.property_type === "apartment";

export function routes(listings: Listing[]) {
  return [
    ...Object.values(PAGE_SEO).map((p) => ({ url: p.path, lastmod: undefined as string | undefined })),
    ...GUIDES.map((g) => ({ url: `/guides/${g.slug}`, lastmod: g.dateModified })),
    ...listings
      .filter((l) => l.slug)
      .map((l) => ({ url: `/property/${l.slug}`, lastmod: l.raw?.updated_at?.slice(0, 10) as string | undefined })),
  ];
}

export function render(url: string, listings: Listing[] | null) {
  const client = new QueryClient();
  const land = listings?.filter(isLand);
  const homes = listings?.filter(isHome);
  const seed = (key: unknown[], data: unknown) => {
    if (data) client.setQueryData(key, data);
  };

  if (url === "/") {
    seed(["properties", "all"], listings);
    seed(["properties", "land"], land);
    seed(["properties", "home"], homes);
  } else if (url === "/land") {
    seed(["properties", "land"], land);
  } else if (url === "/apartments") {
    seed(["properties", "home"], homes);
  } else if (url.startsWith("/property/")) {
    const listing = listings?.find((l) => `/property/${l.slug}` === url);
    if (listing) {
      seed(["property", listing.slug], listing);
      seed(["properties", isLand(listing) ? "land" : "home"], isLand(listing) ? land : homes);
    }
  }

  const seo: { current: SeoProps | null } = { current: null };
  const html = renderToString(
    <QueryClientProvider client={client}>
      <SeoCollector.Provider value={seo}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoCollector.Provider>
    </QueryClientProvider>,
  );
  if (!seo.current) throw new Error(`No <Seo> rendered for ${url}`);

  const state = client.getQueryCache().getAll().some((q) => q.state.data !== undefined) ? dehydrate(client) : null;
  client.clear();

  return { html, head: renderHead(seo.current), seo: seo.current, state };
}
