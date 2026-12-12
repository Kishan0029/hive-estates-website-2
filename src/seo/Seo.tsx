import { createContext, useContext, useEffect } from "react";
import { applyHead, type SeoProps } from "./head";

/** Filled during the build-time prerender; null in the browser. */
export const SeoCollector = createContext<{ current: SeoProps | null } | null>(null);

export function Seo(props: SeoProps) {
  const collector = useContext(SeoCollector);
  if (collector) collector.current = props;

  const serialized = JSON.stringify(props);
  useEffect(() => {
    applyHead(JSON.parse(serialized));
  }, [serialized]);

  return null;
}
