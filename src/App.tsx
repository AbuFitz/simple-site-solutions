import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { RouteFallback } from "@/components/RouteFallback";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import { isTestVisitor, trackEvent } from "@/lib/track";
import { Analytics } from "@vercel/analytics/react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { PressGlow } from "@/components/oss/PressGlow";
import { ScrollGlow } from "@/components/oss/ScrollGlow";
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const Packages = lazy(() => import("./pages/Packages"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Start = lazy(() => import("./pages/Start"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Cookies = lazy(() => import("./pages/Cookies"));
const About = lazy(() => import("./pages/About"));
const TeamMember = lazy(() => import("./pages/TeamMember"));
const Contact = lazy(() => import("./pages/Contact"));
const Work = lazy(() => import("./pages/Work"));
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const Accessibility = lazy(() => import("./pages/Accessibility"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const CheckoutCancel = lazy(() => import("./pages/CheckoutCancel"));
const Onboard = lazy(() => import("./pages/Onboard"));
const Preview = lazy(() => import("./pages/Preview"));
const GuidesHub = lazy(() => import("./pages/GuidesHub"));
const Guide = lazy(() => import("./pages/Guide"));
const WebDesignHub = lazy(() => import("./pages/WebDesignHub"));
const WebDesignLocation = lazy(() => import("./pages/WebDesignLocation"));
const Commerce = lazy(() => import("./pages/Commerce"));
const BarbersSalons = lazy(() => import("./pages/BarbersSalons"));
const Garages = lazy(() => import("./pages/Garages"));
const SmallJob = lazy(() => import("./pages/SmallJob"));
const ShopifySupport = lazy(() => import("./pages/PlatformSupport").then((m) => ({ default: m.ShopifySupport })));
const SystemsSupport = lazy(() => import("./pages/PlatformSupport").then((m) => ({ default: m.SystemsSupport })));
const IonosSupport = lazy(() => import("./pages/PlatformSupport").then((m) => ({ default: m.IonosSupport })));
const Demo = lazy(() => import("./pages/Demo"));
const Partners = lazy(() => import("./pages/Partners"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Domains = lazy(() => import("./pages/Domains"));
const DevTemplate = import.meta.env.DEV ? lazy(() => import("./pages/DevTemplate")) : null;
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

/** After the first page is up, fetch the other main pages in the background so moving around feels instant. */
const prefetch = () => {
  const run = () => {
    void import("./pages/Packages");
    void import("./pages/HowItWorks");
    void import("./pages/FAQ");
    void import("./pages/Start");
    void import("./pages/Preview");
    void import("./pages/Work");
  };
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
};

const App = () => {
  useEffect(() => {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (!conn?.saveData) prefetch();
  }, []);
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href^='mailto:'],a[href^='tel:']");
      if (a) trackEvent(a.getAttribute("href")!.startsWith("tel:") ? "phone_click" : "email_click");
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  return (
  <MotionConfig reducedMotion="user">
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Analytics beforeSend={(e) => (/\/(onboard|checkout)/.test(e.url) || isTestVisitor() ? null : e)} />
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/solutions/websites" element={<Navigate to="/packages" replace />} />
          <Route path="/solutions" element={<Navigate to="/" replace />} />
          <Route path="/solutions/barbers-salons" element={<BarbersSalons />} />
          <Route path="/solutions/garages" element={<Garages />} />
          <Route path="/small-jobs/:slug" element={<SmallJob />} />
          <Route path="/solutions/shopify" element={<ShopifySupport />} />
          <Route path="/solutions/ionos" element={<IonosSupport />} />
          <Route path="/solutions/business-systems" element={<SystemsSupport />} />
          <Route path="/solutions/custom" element={<Navigate to="/" replace />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/integrations" element={<Navigate to="/solutions/barbers-salons" replace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/domains" element={<Domains />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/guides" element={<GuidesHub />} />
          <Route path="/guides/:slug" element={<Guide />} />
          <Route path="/web-design" element={<WebDesignHub />} />
          <Route path="/web-design/:slug" element={<WebDesignLocation />} />
          <Route path="/solutions/commerce" element={<Commerce />} />
          <Route path="/start" element={<Start />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/:slug" element={<TeamMember />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/services" element={<Navigate to="/" replace />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/checkout/success" element={<CheckoutSuccess />} />
          <Route path="/checkout/cancel" element={<CheckoutCancel />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          {/* Hidden onboarding page - not in navigation */}
          <Route path="/onboard" element={<Onboard />} />
          {DevTemplate && <Route path="/__tpl" element={<DevTemplate />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        <PressGlow />
        <ScrollGlow />
        <ChatWidget />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </MotionConfig>
  );
};

export default App;
