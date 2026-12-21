import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ANALYTICS_KEY, loadAnalytics } from "@/lib/analytics";

export const CONSENT_KEY = "oss_cookie_consent";

/** One quiet line at the bottom edge: essential storage is always on, analytics only if accepted. */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(ANALYTICS_KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const choose = (analytics: boolean) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, "accepted");
      window.localStorage.setItem(ANALYTICS_KEY, analytics ? "yes" : "no");
    } catch {
      // ignore
    }
    setOpen(false);
    if (analytics) loadAnalytics();
    window.dispatchEvent(new Event("oss-cookie-consent"));
  };

  useEffect(() => {
    document.body.classList.toggle("has-cookie", open);
    return () => document.body.classList.remove("has-cookie");
  }, [open]);

  if (!open) return null;
  return (
    <div className="oss-cookie" role="dialog" aria-live="polite" aria-label="Cookie notice">
      <p>
        We use Google Analytics to count visits, only if you accept. <Link to="/cookies">Details</Link>
      </p>
      <span className="oss-cookie__btns">
        <button type="button" className="oss-cookie__no" onClick={() => choose(false)}>Essential only</button>
        <button type="button" onClick={() => choose(true)}>Accept</button>
      </span>
    </div>
  );
}
