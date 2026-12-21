import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "@/components/v2/LegalPage";
import { SITE } from "@/data/site";

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

const SECTIONS: LegalSection[] = [
  { id: "who", title: "Who we are", body: (<>
    <p>OneSimpleSite Ltd (company number 17552675, registered in England and Wales) is the controller of the personal data described here. We build websites, online stores and booking systems for businesses, and run a client portal for our customers.</p>
    <p>Questions about your data: {mail}.</p>
  </>) },
  { id: "collect", title: "What we collect", body: (<>
    <ul>
      <li><b>Enquiries and briefs:</b> name, email, phone, business name, trade, location, existing website and what you want built.</li>
      <li><b>Customers:</b> the details above plus agreements, quotes, invoices, payment status, project files, content and images you send us, and support messages.</li>
      <li><b>Client portal:</b> login email, password (stored hashed, never readable by us), optional two-step sign-in, and a record of actions such as signing or downloading a document.</li>
      <li><b>Chat and tools:</b> messages you type into our chat, and the town or postcode you enter in the website preview.</li>
      <li><b>Technical data:</b> IP address, browser and pages requested, kept in our hosting provider's logs for security and fault-finding.</li>
    </ul>
    <p>We do not collect card numbers. Payments are taken by Stripe on its own pages.</p>
    <p>For barber, salon and online store customers we build, we handle your shoppers' or clients' data only on your behalf. See section 8.</p>
  </>) },
  { id: "why", title: "Why we use it", body: (
    <table><thead><tr><th>Purpose</th><th>Lawful basis</th></tr></thead><tbody>
      <tr><td>Reply to enquiries, quote, and take steps before a contract</td><td>Contract (pre-contract steps)</td></tr>
      <tr><td>Build, host and support your project; run the portal; invoice and take payment</td><td>Contract</td></tr>
      <tr><td>Keep accounts and tax records</td><td>Legal obligation</td></tr>
      <tr><td>Security, fraud prevention, improving the site and service</td><td>Legitimate interests</td></tr>
      <tr><td>Marketing emails, if you ask for them</td><td>Consent, which you can withdraw at any time</td></tr>
    </tbody></table>
  ) },
  { id: "share", title: "Who we share it with", body: (<>
    <p>We do not sell personal data. We use a small number of providers to run the service, each only for its job:</p>
    <ul>
      <li>Stripe, to take payments.</li>
      <li>Resend, to deliver email.</li>
      <li>Our hosting, database and file storage providers.</li>
      <li>Google Gemini or xAI Grok, which write chat replies. Your chat messages are sent to them to produce an answer.</li>
      <li>OpenStreetMap and postcodes.io, which show maps and look up postcodes. They receive your IP address and the place you typed.</li>
      <li>Professional advisers, accountants and the authorities where the law requires it.</li>
    </ul>
    <p>Some providers process data outside the UK. Where they do, we rely on the UK adequacy regulations, the UK International Data Transfer Agreement or the UK Addendum to the EU standard contractual clauses.</p>
  </>) },
  { id: "chat", title: "Chat and saved drafts", body: (<>
    <p>We do not store chat messages on our servers and the chat sets no cookies. The conversation lives in your browser tab and disappears when you close it or start a new chat.</p>
    <p>The project brief keeps a draft in your browser's local storage for up to 7 days so a refresh does not lose it. It is not sent to us until you submit, and it is deleted when you submit or choose "Start again".</p>
  </>) },
  { id: "keep", title: "How long we keep it", body: (<>
    <ul>
      <li>Enquiries that do not go ahead: up to 12 months.</li>
      <li>Customer, contract, invoice and payment records: 6 years after the project or plan ends.</li>
      <li>Project files: until delivery and for a reasonable period after, then deleted or returned on request unless we must keep them.</li>
      <li>Server logs: a short rolling period set by our hosting provider.</li>
    </ul>
  </>) },
  { id: "rights", title: "Your rights", body: (<>
    <p>Under UK GDPR you can ask to see your data, correct it, delete it, restrict or object to its use, receive it in a portable format, and withdraw consent. Email {mail} and we will respond within one month. We may ask you to confirm who you are.</p>
    <p>If you are unhappy with how we handle your data, tell us first so we can put it right. You can also complain to the Information Commissioner's Office at <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer">ico.org.uk</a> or on 0303 123 1113.</p>
  </>) },
  { id: "controller", title: "When we are your processor", body: (
    <p>If we build a store, booking system or website that collects data from your own customers, you are the controller and we process that data on your instructions, under the data processing terms in your order. You are responsible for your own privacy notice. We keep that data secure, use it only to provide the service, tell you promptly of any breach affecting it, and delete or return it when the service ends.</p>
  ) },
  { id: "security", title: "Security", body: (
    <p>Connections use HTTPS, passwords are hashed, access to customer data is limited to people who need it, and portal actions are logged. No system is perfectly secure, so if you suspect a problem with your account, email us straight away.</p>
  ) },
  { id: "children", title: "Children", body: (<p>Our services are for businesses and are not aimed at under-18s. We do not knowingly collect their data.</p>) },
  { id: "cookies", title: "Cookies and changes", body: (<>
    <p>We use no advertising cookies. Visits are counted with cookieless analytics, and with Google Analytics only if you choose Accept on the cookie notice. Google then receives your IP address and page activity. See the <Link to="/cookies">cookie policy</Link> for the detail.</p>
    <p>If we change this notice in a meaningful way we will update the date above and, where it affects you, tell you directly.</p>
  </>) },
];

export default function Privacy() {
  return <LegalPage path="/privacy" name="Privacy" title="Privacy policy" intro="What we collect, why, who sees it, how long we keep it and how to exercise your rights." updated="16 December 2026" sections={SECTIONS} />;
}
