import { Link, useParams } from "react-router-dom";
import { GUIDES } from "../content/guides";
import { Seo } from "../seo/Seo";
import { PAGE_SEO } from "../seo/pages";
import { breadcrumbs, organization } from "../seo/schema";
import { absoluteUrl, SITE_URL } from "../seo/site";
import { NotFoundPage } from "./NotFoundPage";

export function GuidesPage() {
  return (
    <div className="pt-24 md:pt-32 pb-20 bg-white min-h-screen">
      <Seo {...PAGE_SEO.guides} jsonLd={[breadcrumbs([["Home", "/"], ["Guides", "/guides"]])]} />
      <div className="max-w-3xl mx-auto px-5">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-hive-ink">Belgaum property guides</h1>
        <p className="mt-4 text-lg text-neutral-500">Practical checks and comparisons for buyers in Belagavi.</p>
        <div className="mt-10 flex flex-col gap-5">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="block rounded-[24px] border border-neutral-200 p-6 hover:border-hive-ink transition-colors"
            >
              <h2 className="text-xl font-bold text-hive-ink">{guide.title}</h2>
              <p className="mt-2 text-neutral-500">{guide.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return <NotFoundPage />;

  const path = `/guides/${guide.slug}`;

  return (
    <article className="pt-24 md:pt-32 pb-20 bg-white min-h-screen">
      <Seo
        title={`${guide.seoTitle} | Hive Estates`}
        description={guide.description}
        path={path}
        type="article"
        jsonLd={[
          organization(),
          {
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
            inLanguage: "en-IN",
            image: absoluteUrl("/og-image.jpg"),
            mainEntityOfPage: absoluteUrl(path),
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbs([["Home", "/"], ["Guides", "/guides"], [guide.title, path]]),
        ]}
      />
      <div className="max-w-3xl mx-auto px-5 text-neutral-600 leading-relaxed text-lg">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm font-medium text-neutral-500">
          <Link to="/" className="hover:text-hive-ink">Home</Link> <span>/</span>{" "}
          <Link to="/guides" className="hover:text-hive-ink">Guides</Link>
        </nav>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-hive-ink">{guide.title}</h1>
        <p className="mt-3 text-sm text-neutral-400">By Hive Estates · Updated {guide.dateModified}</p>
        {guide.body}
      </div>
    </article>
  );
}
