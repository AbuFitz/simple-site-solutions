import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "@/components/v2/LegalPage";
import { SITE } from "@/data/site";

const SECTIONS: LegalSection[] = [
  { id: "about", title: "About these terms", body: (<>
    <p>These terms apply to all work and services supplied by OneSimpleSite Ltd (company number 17552675, registered in England and Wales), "we" or "us", to you, the customer. They form the contract together with your quote or order, which prevails if the two differ.</p>
    <p>By accepting a quote, ordering online or paying an invoice, you agree to these terms. If you are acting for a business, you confirm you have authority to do so.</p>
  </>) },
  { id: "services", title: "What we provide", body: (<>
    <ul>
      <li><b>Websites:</b> Launch (up to 3 main pages, 1 revision round) and Growth (up to 10 main pages, extra on-page SEO, business email setup, basic analytics and 3 revision rounds). Both include design for your business, mobile layouts, copywriting, an enquiry form and essential SEO and speed work. Larger or custom sites are scoped in a written quotation.</li>
      <li><b>OneSimpleCommerce:</b> a built online store with a merchant dashboard, payments and delivery set up, hosting and updates, for the build fee and monthly price stated in your order. Card processing fees charged by Stripe are paid by you.</li>
      <li><b>Barber and salon booking system:</b> online booking, deposits, text reminders, diaries and a customer list for the monthly price stated in your order.</li>
      <li><b>Hosting & Care:</b> the optional monthly plan for websites, described in section 8.</li>
      <li><b>Client portal:</b> a login to follow your project, sign agreements, pay, download documents and raise requests.</li>
    </ul>
    <p>Garage software is in development and is not supplied under these terms until it is launched and offered to you in writing.</p>
  </>) },
  { id: "orders", title: "Quotes and orders", body: (
    <p>A quote is valid for 30 days unless it says otherwise. A contract starts when you accept the quote, sign the agreement, or pay the first payment, whichever is first. We may decline an order, and will refund anything you paid for it if we do. Anything not listed in your quote or package is outside the scope and can be quoted separately.</p>
  ) },
  { id: "prices", title: "Prices and payment", body: (<>
    <p>Prices are in pounds sterling and include VAT where it applies. Launch is paid in full before work begins. Growth is paid in two equal parts of £244.50: one to begin and one before launch. Larger projects follow the payment plan in the quotation. Monthly services are billed in advance by card through Stripe.</p>
    <p>Invoices are due on receipt unless stated. If a payment is late we may pause work, and we may suspend a monthly service after notice. We may charge statutory interest and reasonable recovery costs on overdue business invoices.</p>
  </>) },
  { id: "you", title: "What we need from you", body: (<>
    <p>You agree to:</p>
    <ul>
      <li>give us accurate information, content, images and access promptly, and respond to questions and feedback in reasonable time;</li>
      <li>make sure you own or have permission to use everything you supply, including images, logos, text and music, and that it is lawful;</li>
      <li>keep your login details safe and tell us if you suspect misuse.</li>
    </ul>
    <p>You are responsible for the claims, prices, products and legal notices on your own site or shop, and for complying with the rules for your trade.</p>
  </>) },
  { id: "timing", title: "Timing and changes", body: (<>
    <p>We estimate 5 to 7 working days for Launch and 10 to 14 for Growth, counted from receiving everything we need and the first payment. These are estimates, not guarantees. Delays on your side, such as late content or feedback, move the dates.</p>
    <p>Your package includes the stated number of revision rounds. A round is one consolidated set of changes. Complete redesigns, new pages or features beyond the scope are quoted separately.</p>
  </>) },
  { id: "ownership", title: "Ownership and our portfolio", body: (<>
    <p>When you have paid in full, you own the final design and code we created for you. Third-party items such as fonts, stock images, plugins and platforms stay under their own licences. You keep ownership of everything you supply.</p>
    <p>We may show the work, and say that we made it, in our portfolio and marketing unless you ask us in writing not to.</p>
  </>) },
  { id: "care", title: "Hosting & Care and monthly services", body: (<>
    <p>Hosting & Care is £29 a month. It covers hosting, SSL and one standard-priced domain, weekly backups, security monitoring, up to 3 small content changes a month (up to 30 minutes combined, from text, images and details you supply), support for the existing site, and Google Search Console setup. New pages, redesigns and added features are quoted separately.</p>
    <p>You can cancel Hosting & Care with 30 days' notice. Notice terms for OneSimpleCommerce and the booking system are set out in your order. After cancellation we may keep your site live until the end of the paid period, and will help you hand over your content on request.</p>
  </>) },
  { id: "cancel", title: "Cancelling and refunds", body: (<>
    <p>If you cancel before work starts we will refund what you have paid for that work. Once work has started, deposits and payments for work already done are not refundable, but we will not charge for work we have not begun.</p>
    <p>If you are a consumer (not buying for your business), you have 14 days from the contract to cancel under the Consumer Contracts Regulations. If you ask us to start within that time, you pay for the work done up to the point you cancel. Email {" "}<a href={`mailto:${SITE.email}`}>{SITE.email}</a> to cancel. Nothing here limits your statutory rights.</p>
  </>) },
  { id: "data", title: "Data protection", body: (
    <p>We handle personal data as set out in our <Link to="/privacy">privacy policy</Link>. Where we process your customers' data for you, we do so only on your instructions, keep it secure, and use only providers that meet UK data protection requirements.</p>
  ) },
  { id: "use", title: "Acceptable use", body: (
    <p>You must not use what we supply for anything unlawful, harmful or deceptive, to infringe others' rights, to send spam, or to attack or overload any system. We may suspend a service that breaks this, with notice where we can.</p>
  ) },
  { id: "liability", title: "Liability", body: (<>
    <p>Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or anything else the law does not allow us to limit.</p>
    <p>Otherwise, to the extent the law permits, we are not liable for indirect or consequential loss, loss of profit, revenue, goodwill or data, or for problems caused by third-party services outside our control such as payment, hosting or SMS providers. Our total liability for any claim is limited to the amount you paid us for the service in the 12 months before the claim.</p>
    <p>We do not promise that a service will be uninterrupted or error-free, or that it will produce a particular number of enquiries, bookings or sales.</p>
  </>) },
  { id: "ending", title: "Ending the contract", body: (
    <p>Either of us may end the contract if the other materially breaches it and does not fix the problem within 14 days of written notice, or becomes insolvent. When it ends, payments for work done and any sums due remain payable.</p>
  ) },
  { id: "general", title: "General", body: (<>
    <p>We are not responsible for delay caused by events beyond our reasonable control. If any part of these terms is unenforceable, the rest still applies. These terms and your order are the whole agreement. We may update these terms for future orders; changes do not affect work already ordered. You may not transfer the contract without our consent.</p>
    <p>These terms are governed by the law of England and Wales, and its courts have exclusive jurisdiction, except that consumers may also bring claims in the courts of the part of the UK where they live.</p>
    <p>Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
  </>) },
];

export default function Terms() {
  return <LegalPage path="/terms" name="Terms" title="Terms of service" intro="The terms for our websites, online stores, booking systems and monthly plans, in plain English." updated="16 December 2026" sections={SECTIONS} />;
}
