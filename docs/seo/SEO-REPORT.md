# Hive Estates – SEO research and implementation report

Date: 12 December 2026 · Site: https://www.hiveestates.in · Stack: Vite + React SPA on Vercel (not Next.js)

## How to read the evidence

| Label | Meaning |
| --- | --- |
| **Verified** | Observed directly: Google autocomplete (`hl=en`, `gl=in`), competitor HTML, the repository, the live site, the listings database |
| **Estimate** | My judgement from the above. Not a measured number |

**No search volumes or difficulty scores are given.** No keyword tool or Search Console data was available. Autocomplete shows that people type a phrase, not how often. No rankings were measured (the search tool used is US-only).

## 1. Key findings

1. **"Belgaum" leads "Belagavi" in search phrasing (verified).** Autocomplete for "…belgaum" returns many specific suggestions; "…belagavi" returns few and often redirects to "belgaum". The site used "Belagavi" in its only title and H1.
2. **Inventory is three plot layouts** (Sambra Road, Pant Balekundri, Sulaga/Rakaskop Road), all "Price on Request". There are no flats or houses. Ranking for apartment or house terms is unlikely until listings exist.
3. **The brand name is contested.** Autocomplete for "hive estates" is entirely UK agencies. Target "Hive Estates Belgaum / Belagavi" first.
4. **Portals dominate the head terms** (99acres, Magicbricks, RealEstateIndia). A small site's realistic openings are long-tail, locality and project-name searches, plus Google Business Profile results.

## 2. Keywords

Competition column is an **estimate**. Intent: T = transactional, C = commercial research, I = informational, N = navigational.

### Primary

| Keyword | Autocomplete (verified) | Intent | Competition (est.) | Page |
| --- | --- | --- | --- | --- |
| plots for sale in belgaum | Yes, with price modifiers | T | High | `/land` |
| na plots in belgaum | Yes, incl. "price" | T | Medium–high | `/land` |
| land for sale in belgaum | Yes | T | High | `/land` |
| real estate in belgaum | Yes (agents, developers, companies) | C | High | `/` |
| property for sale in belgaum | Yes | T | High | `/` |
| flats for sale in belgaum / apartments in belgaum | Yes, strong | T | High; no inventory | `/apartments` |
| house for sale in belgaum | Yes, with price bands | T | High; no inventory | `/apartments` |

### Secondary

residential plots in belgaum · plots in belgaum · site for sale in belgaum · buda plots in belgaum (target only if a listing is BUDA-approved) · villas in belgaum · property dealers / agents in belgaum · agriculture land for sale in belgaum (only if farmland is listed)

"Plotted land in Belgaum" produced no evidence of its own; it is covered naturally by the plot pages.

### Long-tail

| Keyword | Evidence | Page |
| --- | --- | --- |
| plots for sale in sambra belgaum | Autocomplete | Seven Acres listing |
| plots near belgaum airport | Autocomplete | Yashwant Enclave listing, comparison guide |
| rakaskop road plots / plots in sulaga | No suggestions; low-volume bet | Shivneri listing |
| plots in balekundri | No suggestions; low-volume bet | Yashwant listing |
| plots in ganeshpur / shindoli / kanbargi belgaum | Autocomplete | Ganeshpur mentioned on Shivneri content; others need listings |
| plots for sale in belgaum under 10 / 20 / 30 lakhs | Autocomplete | Needs published prices |
| 2 bhk / 3 bhk flats in (tilakwadi) belgaum | Autocomplete | Needs listings |
| best area to buy plot in belgaum | No suggestions | Comparison guide |
| things to check before buying a plot in belgaum | No suggestions | Checklist guide |

### Brand

Hive Estates Belgaum · Hive Estates Belagavi · Hive Estates plots · Hive Estates properties · Hive Estates real estate (N) → `/`, `/about`, `/contact`. Project names (Seven Acres, Yashwant Enclave, Shivneri Enclave) → listing pages.

## 3. Competitors (HTML fetched 12 Dec 2026)

| Site | Title pattern | Structured data | Notes |
| --- | --- | --- | --- |
| 99acres plots page | "Plots for sale in Belgaum - 197+ …" | BreadcrumbList, ItemList | Listing counts, locality sub-pages, price-band pages |
| Magicbricks plots page | "Plots for Sale in Belgaum - 114+ …" | Includes FAQPage, RealEstateListing, Offer, ItemList | Locality sections |
| RealEstateIndia | "Plots for sale in Belagavi \| Buy 80+ …" | ItemList, Offer, Product | Locality + size in listing headings |
| LocalMakaan | "Plots for Sale in Belagavi \| …" | None found | Long guide text, "best locations", price trends |
| orionis.in (developer) | Brand + "Leading Builders" | None found | No meta description |
| nooranicorbel.com (developer) | "Real Estate \| …" | WebSite, VideoObject | Project pages |

Housing.com returned no readable metadata to the script; NoBroker returned a generic page.

**Gaps Hive Estates can use (estimate):** portals carry mixed, sometimes stale listings and little per-project detail. Hive can win on complete, current, honest project pages: survey number, approval authority, layout plan, real photos, distances, prices.

## 4. Technical audit (before)

| Area | Finding |
| --- | --- |
| Titles / descriptions | One title for every URL; no descriptions anywhere |
| Canonical, Open Graph, Twitter | None |
| Rendering | Empty `<div id="root">`; content and metadata required JavaScript. Link previews showed nothing useful |
| robots.txt / sitemap.xml | Both returned the app's HTML with status 200 |
| Unknown URLs | Status 200, blank page |
| Structured data | None |
| Links | Homepage area pills and category cards were `href="#"`; footer social icons still are |
| Indexing | Admin pages had no noindex |
| Performance | Render-blocking translate script; content hidden until JS ran; admin code shipped to every visitor; brochures up to 1.2 MB; an uncommitted 2.5 MB hero PNG |

## 5. Implemented

- Per-page title, description, canonical, Open Graph and Twitter tags (`src/seo/`). Listing pages derive theirs from database fields.
- Build-time prerendering of every public route with content and data (`src/entry-server.tsx`, `scripts/prerender.mjs`).
- Generated `sitemap.xml` and `robots.txt`.
- Real 404 status for unknown URLs; `noindex` for admin and missing listings; no trailing slashes (`vercel.json`).
- JSON-LD: RealEstateAgent (confirmed address and phone), WebSite, BreadcrumbList, ItemList, RealEstateListing, Article. An Offer is added only when a listing has a public price.
- Headings and copy retargeted to "Belgaum" with "Belagavi" alongside; descriptive image alt text.
- Buyer information on `/land` and `/apartments`; two guides under `/guides`; internal links between listings, guides and categories.
- Performance: hero WebP (2.5 MB → 216 KB), brochures recompressed, async translate script, lazy-loaded admin, long caching for hashed assets.

Deliberately **not** added: ratings or reviews, FAQPage, Product.

## 6. Location-page strategy

No locality landing pages yet: with one listing per area they would duplicate the listing page.

**Create one when** a locality has at least 3 active listings (or 2 plus substantial first-hand content: own photos, road and utility notes, verified price range).

Order, by evidence: Sambra Road / Balekundri (two listings already) → Tilakwadi, Hindwadi (flat demand) → Ganeshpur, Shindoli, Kanbargi (plot demand) → Shahapur, Vadgaon, Angol, Nanawadi, Mahantesh Nagar. Udyambag had no evidence in this research.

## 7. Content roadmap

Published: plot-buying checklist; comparison of the three layout locations.

| Next | Intent | Needs first |
| --- | --- | --- |
| Plot prices in Belgaum by area | C | Real prices / guidance values with sources |
| BUDA vs gram panchayat approval in Belagavi | I | Confirmation from BUDA or a property lawyer |
| Apartments vs independent houses in Belgaum | C | Apartment or house inventory |
| Building a house on your plot: approvals and steps | I | Local architect or lawyer review |

## 8. Business facts

Confirmed and applied: office at 1st Main Road, Tilakwadi, Belagavi 590006; phone +91 95357 45513 (site, WhatsApp link, schema); sale only, no rentals.

Still open:

| Item | Problem |
| --- | --- |
| Social links | All `#` |
| Claims | "200+ families", "50+ projects", "5+ years", "3x more enquiries", "new properties every week": publish only if true |
| Email addresses | `hello@` and `support@hiveestates.in` not yet confirmed to work |
| Map pin | Confirm the Contact page map points at the office |
| Coverage claims | FAQ names localities with no listings |
| Seven Acres plot size | Database says 1500 sq.ft; the layout plan shows mostly 9 × 12 m (about 1,163 sq.ft) |
| Approvals | Two brochures print "NA Layout (Panchayat)" while site copy says clear-title / approved. Confirm each layout's approval, including any BUDA requirement and RERA status |
| Search defaults | Homepage search defaults to Apartment in Tilakwadi, which returns nothing |

## 9. External setup (cannot be done from code)

1. Deploy, then open `/sitemap.xml`, `/robots.txt`, a listing URL and a made-up URL (expect 404).
2. **Google Search Console:** verify the domain, submit the sitemap, request indexing for `/`, `/land` and the three listings.
3. **Google Business Profile** using exactly the same name, address and phone as the site.
4. **Vercel Deploy Hook** triggered by a Supabase database webhook on `properties`, so listing changes refresh prerendered pages and the sitemap. Until then, redeploy after editing listings.
5. Bing Webmaster Tools; analytics (none is installed).
6. Test listing pages in Google's Rich Results Test.

## 10. Recommended next steps

1. Close the open items in section 8, especially approvals.
2. Publish prices, or at least "starting from", on the three listings.
3. Add real site photos; brochure scans make weak card and share images.
4. Add consistent listings on JustDial, Sulekha and local directories, linking to the site.
5. Review Search Console queries after 4–6 weeks and retune titles from real data.

Ranking results depend on competition, inventory, reviews, links and time. None of this guarantees a first-page position.

## Sources

- https://www.99acres.com/residential-land-plots-in-belgaum-ffid
- https://www.magicbricks.com/residential-plots-land-for-sale-in-belgaum-pppfs
- https://www.realestateindia.com/belgaum-property/residential-land-for-sale.htm
- https://localmakaan.com/residential/plot-and-lands/india/karnataka/belagavi
- https://orionis.in/ · https://www.nooranicorbel.com/
- https://allaboutbelgaum.com/news/58-villages-to-join-belagavis-urban-map-under-new-buda-scheme/
- https://allaboutbelgaum.com/news/sambra-airport-access-road-to-be-widened-to-four-lanes/
