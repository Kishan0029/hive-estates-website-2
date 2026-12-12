import { Link } from "react-router-dom";
import { Seo } from "../seo/Seo";

export function NotFoundPage() {
  return (
    <div className="pt-32 pb-24 px-5 text-center min-h-screen">
      <Seo title="Page not found | Hive Estates" description="This page does not exist on Hive Estates." noindex />
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-hive-ink">Page not found</h1>
      <p className="mt-4 text-neutral-500">The page you were looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/land" className="rounded-full bg-hive-ink px-6 py-3 text-sm font-semibold text-white">
          View plots for sale
        </Link>
        <Link to="/" className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold text-hive-ink">
          Return home
        </Link>
      </div>
    </div>
  );
}
