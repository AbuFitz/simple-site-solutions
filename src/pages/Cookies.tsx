import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "@/components/v2/LegalPage";
import { SITE } from "@/data/site";

const SECTIONS: LegalSection[] = [
  { id: "what", title: "What this covers", body: (
    <p>Cookies are small files a website stores on your device. We also use your browser's local and session storage, which works in a similar way. This page lists everything this site stores and why.</p>
  ) },
  { id: "use", title: "What we use", body: (<>
    <table><thead><tr><th>Item</th><th>Purpose</th><th>Lasts</th></tr></thead><tbody>
      <tr><td>Cookie preference (local storage)</td><td>Remembers your choice on the cookie banner</td><td>Until you clear it</td></tr>
      <tr><td>Google Analytics (<code>_ga</code>, <code>_ga_9Y5LVMS0Z9</code>), only if you accept</td><td>Counts visits and which pages are used, so we can improve the site</td><td>Up to 2 years</td></tr>
      <tr><td>Theme (local storage)</td><td>Remembers light or dark mode</td><td>Until you clear it</td></tr>
      <tr><td>Project brief draft (local storage)</td><td>Keeps your answers if you refresh before submitting</td><td>Up to 7 days, or until you submit</td></tr>
      <tr><td>Preview details (session storage)</td><td>Carries your website preview into the project brief</td><td>Until you close the tab</td></tr>
      <tr><td>Chat conversation (session storage)</td><td>Keeps the chat visible while you browse</td><td>Until you close the tab</td></tr>
    </tbody></table>
    <p>Everything except Google Analytics is strictly necessary for features you ask for, so it does not need consent. On the client portal, a sign-in cookie keeps you logged in and is likewise essential.</p>
  </>) },
  { id: "not", title: "What we do not use", body: (
    <p>No advertising cookies and no social media embeds. If you choose Accept on the cookie notice we use Google Analytics to count visits and see which pages are used; Google receives your IP address and page activity for that. If you choose Essential only, it never loads. You can change your mind by clearing this site's storage in your browser. We never sell your data or use it for advertising.</p>
  ) },
  { id: "third", title: "Maps and lookups", body: (
    <p>Our local area pages load a map from openstreetmap.org. If you use the website preview and type a town or postcode, your browser looks it up with OpenStreetMap or postcodes.io. Those services see your IP address and what you typed. They are community and public-data services, not advertising networks, and we add no cookies for them.</p>
  ) },
  { id: "control", title: "Controlling storage", body: (<>
    <p>You can clear or block cookies and site storage in your browser settings: <a href="https://support.google.com/chrome/answer/95647" rel="noopener noreferrer">Chrome</a>, <a href="https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox" rel="noopener noreferrer">Firefox</a>, <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" rel="noopener noreferrer">Safari</a> and <a href="https://support.microsoft.com/microsoft-edge" rel="noopener noreferrer">Edge</a>. Blocking essential storage may stop forms, the chat or the portal working.</p>
    <p>For how we handle personal data more broadly, see the <Link to="/privacy">privacy policy</Link>. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
  </>) },
];

export default function Cookies() {
  return <LegalPage path="/cookies" name="Cookies" title="Cookie policy" intro="The few things this site stores in your browser, and why. Analytics only if you accept, and no advertising." updated="21 December 2026" sections={SECTIONS} />;
}
