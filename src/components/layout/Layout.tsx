import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Foot, WhatsAppFloat } from "@/components/v2/Shell";
import { Header } from "@/components/v2/Header";
import { CookieConsent } from "@/components/CookieConsent";

interface LayoutProps {
  children: ReactNode;
  /** Page class for older page compositions, e.g. "pg pg-inner ab". New pages need none. */
  pageClass?: string;
}

export function Layout({ children, pageClass = "" }: LayoutProps) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`v2 page-container overflow-x-clip ${pageClass}`.trim()}>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <CookieConsent />
      <Foot />
      {pathname !== "/start" && <WhatsAppFloat />}
    </div>
  );
}
