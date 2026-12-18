import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ApartmentsPage } from "./pages/ApartmentsPage";
import { LandPage } from "./pages/LandPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { PostPropertyPage } from "./pages/PostPropertyPage";
import { PageTransition } from "./components/PageTransition";

import { GuidePage, GuidesPage } from "./pages/GuidePages";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Seo } from "./seo/Seo";
import { reapplyGoogleTranslate } from "./lib/translate";

// Admin pages are loaded on demand so buyers never download the admin bundle.
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout").then((m) => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage").then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import("./pages/admin/AdminDashboardPage").then((m) => ({ default: m.AdminDashboardPage })));
const AdminPropertiesPage = lazy(() => import("./pages/admin/AdminPropertiesPage").then((m) => ({ default: m.AdminPropertiesPage })));
const AdminNewPropertyPage = lazy(() => import("./pages/admin/AdminNewPropertyPage").then((m) => ({ default: m.AdminNewPropertyPage })));
const AdminEditPropertyPage = lazy(() => import("./pages/admin/AdminEditPropertyPage").then((m) => ({ default: m.AdminEditPropertyPage })));
const AdminInquiriesPage = lazy(() => import("./pages/admin/AdminInquiriesPage").then((m) => ({ default: m.AdminInquiriesPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const t1 = window.setTimeout(reapplyGoogleTranslate, 150);
    const t2 = window.setTimeout(reapplyGoogleTranslate, 800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);
  return null;
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Seo title="Admin | Hive Estates" description="Hive Estates administration." noindex />
      {children}
    </Suspense>
  );
}

function PublicLayout() {
  const location = useLocation();
  return (
    <div className="flex-1 w-full relative">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/apartments" element={<ApartmentsPage />} />
          <Route path="/land" element={<LandPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/post-property" element={<PostPropertyPage />} />
          <Route path="/property/:slug" element={<PropertyDetailPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuidePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

/** Router-less tree, shared with the build-time prerender (src/entry-server.tsx). */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Admin section — no public navbar/footer */}
        <Route path="/admin/login" element={<AdminShell><AdminLoginPage /></AdminShell>} />
        <Route path="/admin" element={<AdminShell><AdminLayout /></AdminShell>}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="properties" element={<AdminPropertiesPage />} />
          <Route path="properties/new" element={<AdminNewPropertyPage />} />
          <Route path="properties/:id/edit" element={<AdminEditPropertyPage />} />
          <Route path="inquiries" element={<AdminInquiriesPage />} />
        </Route>

        {/* Public site with navbar + footer */}
        <Route
          path="/*"
          element={
            <div className="bg-white text-hive-ink antialiased min-h-screen flex flex-col">
              <Navbar />
              <PublicLayout />
              <Footer />
            </div>
          }
        />
      </Routes>
    </>
  );
}
