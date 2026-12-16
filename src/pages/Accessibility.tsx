import { LegalPage, type LegalSection } from "@/components/v2/LegalPage";
import { SITE } from "@/data/site";

const SECTIONS: LegalSection[] = [
  { id: "commitment", title: "Our commitment", body: (
    <p>We want everyone to be able to use onesimplesite.co.uk. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we build the sites we make for customers to the same standard.</p>
  ) },
  { id: "how", title: "What we do", body: (
    <ul>
      <li>Full keyboard use with a visible focus indicator and a skip link.</li>
      <li>Clear headings and landmarks, and labelled form fields with plain error messages.</li>
      <li>Text and controls that meet colour contrast requirements, in light and dark mode.</li>
      <li>Text that resizes to 200% without losing content, and layouts that work on a phone.</li>
      <li>Reduced motion respected: if your device asks for it, movement is switched off.</li>
      <li>Images have text alternatives, and important content is never only inside an image or a canvas.</li>
    </ul>
  ) },
  { id: "testing", title: "How we check", body: (
    <p>We run automated checks with axe on our pages before each release, and test by hand with a keyboard, at phone and desktop widths and with reduced motion on. Automated tools do not catch everything, so please tell us when something gets in your way.</p>
  ) },
  { id: "limits", title: "Known limitations", body: (
    <ul>
      <li>Screenshots of customer websites show those sites as they were when captured. They are decorative previews, and each project has a text description.</li>
      <li>The barbers and salons demo and some third-party content, such as embedded maps, are not fully within our control and may fall short in places.</li>
    </ul>
  ) },
  { id: "feedback", title: "Tell us about a problem", body: (
    <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the page and what happened, and say if you would like the information in another format. We will reply by email and work to put it right.</p>
  ) },
  { id: "enforcement", title: "If you are not satisfied", body: (
    <p>You can contact the Equality Advisory and Support Service (<a href="https://www.equalityadvisoryservice.com" rel="noopener noreferrer">equalityadvisoryservice.com</a>) if you are unhappy with our response. This statement was last reviewed on 16 December 2026.</p>
  ) },
];

export default function Accessibility() {
  return <LegalPage path="/accessibility" name="Accessibility" title="Accessibility statement" intro="How we make this site usable by everyone, how we check, and how to tell us when we miss." updated="16 December 2026" sections={SECTIONS} />;
}
