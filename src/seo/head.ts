import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME } from "./site";

export interface SeoProps {
  title: string;
  description: string;
  /** Canonical path, e.g. "/land". Omit on pages that must not declare one. */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: object[];
}

interface Tag {
  tag: "meta" | "link";
  key: [attr: string, value: string];
  attr: "content" | "href";
  value: string | null;
}

// Shared by the browser (applyHead) and the build-time prerender (renderHead)
// so both always emit exactly the same tags.
function tags({ title, description, path, image, type = "website", noindex }: SeoProps): Tag[] {
  const url = path && !noindex ? absoluteUrl(path) : null;
  const img = absoluteUrl(image || DEFAULT_OG_IMAGE);
  const meta = (attr: "name" | "property", name: string, value: string | null): Tag => ({
    tag: "meta",
    key: [attr, name],
    attr: "content",
    value,
  });

  return [
    meta("name", "description", description),
    meta("name", "robots", noindex ? "noindex, follow" : null),
    { tag: "link", key: ["rel", "canonical"], attr: "href", value: url },
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:locale", "en_IN"),
    meta("property", "og:type", type),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:url", url),
    meta("property", "og:image", img),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:image", img),
  ];
}

const jsonLdString = (items: object[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": items }).replace(/</g, "\\u003c");

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderHead(props: SeoProps): string {
  const lines = [`<title>${escapeHtml(props.title)}</title>`];
  for (const t of tags(props)) {
    if (t.value === null) continue;
    lines.push(`<${t.tag} ${t.key[0]}="${t.key[1]}" ${t.attr}="${escapeHtml(t.value)}" />`);
  }
  if (props.jsonLd?.length) {
    lines.push(`<script type="application/ld+json" id="seo-jsonld">${jsonLdString(props.jsonLd)}</script>`);
  }
  return lines.join("\n    ");
}

export function applyHead(props: SeoProps) {
  document.title = props.title;

  for (const t of tags(props)) {
    const selector = `${t.tag}[${t.key[0]}="${t.key[1]}"]`;
    let el = document.head.querySelector(selector);
    if (t.value === null) {
      el?.remove();
      continue;
    }
    if (!el) {
      el = document.createElement(t.tag);
      el.setAttribute(t.key[0], t.key[1]);
      document.head.appendChild(el);
    }
    el.setAttribute(t.attr, t.value);
  }

  let script = document.getElementById("seo-jsonld");
  if (!props.jsonLd?.length) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.id = "seo-jsonld";
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }
  script.textContent = jsonLdString(props.jsonLd);
}
