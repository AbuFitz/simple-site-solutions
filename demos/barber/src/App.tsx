import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDemo, processDue } from "./lib/store";
import { Toasts } from "./components/ui";
import { SiteLayout } from "./pages/site/SiteLayout";
import { Home } from "./pages/site/Home";
import { Services } from "./pages/site/Services";
import { Book } from "./pages/site/Book";
import { Booking } from "./pages/site/Booking";

const Studio = lazy(() => import("./pages/studio/StudioLayout"));

export function App() {
  const vertical = useDemo((s) => s.vertical);
  const loc = useLocation();
  useEffect(() => {
    document.documentElement.dataset.vertical = vertical;
    processDue();
  }, [vertical]);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="book" element={<Book />} />
          <Route path="booking/:ref" element={<Booking />} />
        </Route>
        <Route path="studio/*" element={<Suspense fallback={<div className="wrap" style={{ padding: 40 }}>Loading the back office…</div>}><Studio /></Suspense>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toasts />
    </>
  );
}
