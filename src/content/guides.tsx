/**
 * Buyer guides. Project facts come from the developer brochures in public/properties/layouts.
 * Update `dateModified` whenever a guide is edited, and re-check project rows when listings change.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface Guide {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  datePublished: string;
  dateModified: string;
  body: ReactNode;
}

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-bold text-hive-ink mt-10 mb-3">{children}</h2>
);
const P = ({ children }: { children: ReactNode }) => <p className="mt-3">{children}</p>;
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-hive-ink">
    {children}
  </a>
);
const In = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="underline underline-offset-4 text-hive-ink font-semibold">
    {children}
  </Link>
);

const SEVEN = "/property/seven-acres-premium-residential-na-plots";
const YASHWANT = "/property/yashwant-enclave-na-plots-near-belagavi-airport";
const SHIVNERI = "/property/shivneri-enclave-na-plots-on-rakaskop-road";

const COMPARISON: [label: string, seven: string, yashwant: string, shivneri: string][] = [
  ["Location", "Sambra Road", "Pant Balekundri B.K.", "Sulaga village, Rakaskop Road"],
  ["Survey no.", "779 & 763", "104", "91A/4"],
  ["Main road", "90 m", "100 m (Belagavi–Bagalkot road)", "Layout plan shows main road frontage"],
  ["City access", "4.5 km central bus stand, 6.5 km railway station", "3 km Belagavi Airport, Sambra", "6 km Belgaum city, 3 km Ganeshpur"],
  ["Schools", "850 m Podar International School", "2.5 km KV School, Sambra", "4 km KV 2 School"],
  ["Hospital", "Not stated", "2 km Cardinal Gracias Hospital, Modga", "4 km Military Hospital"],
  ["Approval as printed", "NA & KGP, CTS approved layout", "NA layout (Panchayat)", "NA layout (Panchayat)"],
  ["Lenders named", "SBI, LIC HFL, Repco", "SBI, HDFC, Kotak, IDFC First, LIC HFL, Repco", "SBI, HDFC, Kotak, IDFC First, LIC HFL, Repco"],
];

export const GUIDES: Guide[] = [
  {
    slug: "buying-a-plot-in-belgaum-checklist",
    title: "Checklist before buying a plot in Belgaum",
    seoTitle: "Things to Check Before Buying a Plot in Belgaum",
    description:
      "What to verify before buying a residential plot in Belgaum (Belagavi): NA conversion, layout approval, title, EC, RERA, site conditions and bank loan.",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    body: (
      <>
        <P>
          A plot can look ready on the ground and still have gaps on paper. Work through these checks before you pay any
          advance. This is general information, not legal advice, so have a property lawyer review the documents.
        </P>

        <H2>1. Is the land converted to non-agricultural (NA) use?</H2>
        <P>
          Ask for the conversion order for the survey number you are buying in, and check that the survey number on the
          order, the layout plan and the sale deed all match.
        </P>

        <H2>2. Who approved the layout?</H2>
        <P>
          NA conversion and layout approval are separate things. Ask to see the approval for the layout plan itself, note
          which authority issued it and on what date, and confirm it with that authority.
        </P>
        <P>
          This matters around Belagavi: local media{" "}
          <Ext href="https://allaboutbelgaum.com/news/58-villages-to-join-belagavis-urban-map-under-new-buda-scheme/">
            reported in April 2025
          </Ext>{" "}
          that the Belagavi Urban Development Authority (BUDA) had brought a number of surrounding villages, including
          Sambra, Balekundri and Sulaga, into its local planning area. If your plot is in such a village, ask BUDA what
          approval applies.
        </P>

        <H2>3. Is the title clear?</H2>
        <P>
          Ask for the chain of sale deeds and the RTC (record of rights). You can look up land records on the state's{" "}
          <Ext href="https://landrecords.karnataka.gov.in/">Bhoomi portal</Ext>. Check the khata or property ID for the
          individual plot too.
        </P>

        <H2>4. Is there a loan or charge on it?</H2>
        <P>
          Get an Encumbrance Certificate (EC) through the Sub-Registrar or{" "}
          <Ext href="https://kaveri.karnataka.gov.in/">Kaveri Online Services</Ext>. An EC shows registered transactions
          only, so it does not replace a title check.
        </P>

        <H2>5. Does the project need RERA registration?</H2>
        <P>
          Under the Real Estate (Regulation and Development) Act, 2016, projects on more than 500 square metres or with
          more than eight units generally have to be registered. Search for the project on{" "}
          <Ext href="https://rera.karnataka.gov.in/">Karnataka RERA</Ext> rather than relying on a number printed in an
          advertisement.
        </P>

        <H2>6. What is actually built on the site?</H2>
        <P>
          Visit in person. Check road width, drainage, water connection and electricity against what was promised, and
          have your plot's boundaries and measurements confirmed against the layout plan.
        </P>

        <H2>7. Will a bank lend against it?</H2>
        <P>
          Lender names on a brochure are not a loan sanction. Ask your own bank to confirm it will lend on this layout and
          this plot.
        </P>

        <H2>Next step</H2>
        <P>
          See the <In to="/land">plots currently listed in Belgaum</In>, or{" "}
          <In to="/guides/sambra-road-balekundri-rakaskop-road-plots">compare the three plot locations</In>.
        </P>
      </>
    ),
  },
  {
    slug: "sambra-road-balekundri-rakaskop-road-plots",
    title: "Plots on Sambra Road, Balekundri or Rakaskop Road?",
    seoTitle: "Sambra Road vs Balekundri vs Rakaskop Road Plots",
    description:
      "Compare NA residential plot layouts on Sambra Road, at Balekundri near Belagavi airport and at Sulaga on Rakaskop Road: access, schools, approvals, lenders.",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    body: (
      <>
        <P>
          Hive Estates currently lists three residential layouts, two to the east of Belgaum towards Sambra and one to the
          west towards Rakaskop. The table below is taken from the developer's (Quality Developers) brochures as of
          December 2026. Distances and approvals are as printed there and have not been independently measured here.
        </P>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full min-w-[640px] text-sm text-left">
            <thead className="bg-neutral-50 text-hive-ink">
              <tr>
                <th className="p-3" scope="col"> </th>
                <th className="p-3" scope="col"><In to={SEVEN}>Seven Acres</In></th>
                <th className="p-3" scope="col"><In to={YASHWANT}>Yashwant Enclave</In></th>
                <th className="p-3" scope="col"><In to={SHIVNERI}>Shivneri Enclave</In></th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-neutral-200 align-top">
                  <th className="p-3 font-semibold text-hive-ink" scope="row">{label}</th>
                  {cells.map((cell, i) => (
                    <td key={i} className="p-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H2>If you want to be near the city</H2>
        <P>
          Of the three, <In to={SEVEN}>Seven Acres on Sambra Road</In> states the shortest distance to the central bus
          stand. Its brochure also lists a garden, gym and swimming pool.
        </P>

        <H2>If you travel by air or work towards Sambra</H2>
        <P>
          <In to={YASHWANT}>Yashwant Enclave at Balekundri</In> is stated to be 3 km from Belagavi Airport. Local media
          have{" "}
          <Ext href="https://allaboutbelgaum.com/news/sambra-airport-access-road-to-be-widened-to-four-lanes/">
            reported a plan to widen the airport road
          </Ext>{" "}
          to four lanes; it depends on land acquisition, so do not pay a premium for it until work is complete.
        </P>

        <H2>If you prefer the west side of the city</H2>
        <P>
          <In to={SHIVNERI}>Shivneri Enclave at Sulaga</In> is stated to be 3 km from Ganeshpur and 4 km from the Military
          Hospital and canteen.
        </P>

        <H2>Before you decide</H2>
        <P>
          Visit each site at the time of day you would normally travel, and run the{" "}
          <In to="/guides/buying-a-plot-in-belgaum-checklist">document checklist</In> on the plot you shortlist, including
          which authority has approved the layout.
        </P>
      </>
    ),
  },
];
