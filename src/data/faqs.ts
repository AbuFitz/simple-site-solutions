export type FaqTopic = "Websites" | "Online stores" | "Barbers and salons" | "Garages" | "Working with us";
export interface Faq { question: string; answer: string; topic: FaqTopic }

export const faqs: Faq[] = [
  {
    question: "How much does a website cost?",
    topic: "Websites",
    answer:
      "We have two fixed packages: Launch at £189 (previously £249) for a straightforward website, and Growth at £489 (previously £649) for a fuller website with individual service pages. Larger projects get a tailored quotation, and online stores are sold separately as OneSimpleCommerce. Each package lists exactly what is included on the packages page. Optional extras and the optional £29/month Hosting & Care plan are priced separately and shown there.",
  },
  {
    question: "How long does it take to build my website?",
    topic: "Websites",
    answer:
      "Our estimate is 5 to 7 working days for Launch and 10 to 14 working days for Growth. The clock starts once we have the agreed information, assets, account access and initial payment, so late content or slow feedback moves the date. Enterprise timings are agreed in the quotation.",
  },
  {
    question: "What's included in every package?",
    topic: "Websites",
    answer:
      "Both fixed packages include a design around your business, mobile-friendly layouts, website copywriting, an enquiry form tested with your inbox, phone and email links where needed, essential SEO, speed optimisation and cookie controls configured around the services your site actually uses.",
  },
  {
    question: "What's the difference between the packages?",
    topic: "Websites",
    answer:
      "Launch (£189) is up to 3 main pages with 1 revision round. Growth (£489) is up to 10 main pages with content planning and navigation, one-off advanced on-page SEO, business email setup, basic analytics setup and 3 revision rounds. Enterprise is for requirements that need their own plan and price, such as online shops, customer accounts and integrations.",
  },
  {
    question: "Which package should I choose?",
    topic: "Websites",
    answer:
      "Launch suits a business that needs a clear website explaining what it does and how to get in touch. Growth suits a business with several services or locations that wants a page for each and a stronger search setup. If you need a shop, customer accounts or other integrations, ask us about Enterprise.",
  },
  {
    question: "Is SEO included?",
    topic: "Websites",
    answer:
      "Essential SEO is included in both fixed packages: clear page titles, search descriptions, heading structure, image descriptions and a sitemap. Growth adds a one-off advanced on-page SEO setup covering service and location keyword research, page-specific content improvements, links between related pages and structured business information. SEO results are never guaranteed.",
  },
  {
    question: "How is this different from hiring a web designer?",
    topic: "Working with us",
    answer:
      "We work to a fixed price and a written scope rather than an open-ended design project. Each package has a set number of pages and revision rounds, so you know the cost and timing before work starts. Anything outside that scope, such as new functionality or a substantial change of direction, is quoted separately.",
  },
  {
    question: "Can I choose my own design?",
    topic: "Websites",
    answer:
      "Yes, within the package. We agree the colours, typography and layout with you, using your supplied branding and images, and you get revision rounds to refine it (1 for Launch, 3 for Growth). For anything larger, ask us about Enterprise.",
  },
  {
    question: "What if I need changes after we launch?",
    topic: "Working with us",
    answer:
      "We can help. The optional Hosting & Care plan (£29/month) includes up to 3 small content changes a month, within 30 minutes combined. Anything beyond that, or without the plan, we'll quote before doing the work.",
  },
  {
    question: "What do you need from me to get started?",
    topic: "Working with us",
    answer:
      "Your business name and contact details, your services, and any images or logos you want to use. One short form collects it. If you are missing anything, such as wording or photos, we will help.",
  },
  {
    question: "What about hosting?",
    topic: "Working with us",
    answer:
      "One optional monthly plan: Hosting & Care at £29/month covers hosting, SSL and one standard-priced domain, weekly backups and security monitoring, up to 3 small content changes a month, and Google Search Console setup. It runs month to month and either side can cancel with 30 days' notice. The website belongs to you after full payment, with source files handed over; hosting and third-party subscriptions are separate from the build price.",
  },
  {
    question: "What are the payment terms?",
    topic: "Working with us",
    answer:
      "Launch: £189 before work begins. Growth: £244.50 to begin and £244.50 before launch. Enterprise: as set out in the quotation. How payment is taken is confirmed with you when your enquiry is accepted.",
  },
  {
    question: "What add-ons do you offer?",
    topic: "Websites",
    answer:
      "Logo Design (£49), Google Business Profile Setup (£39), Booking System Setup (£39), Extra Email Templates ×3 (£29), SEO Audit Report (£59), and Legal Pages Pack (£19). These are optional extras you can add to Launch or Growth. Speed optimisation is already included in both packages.",
  },
  {
    question: "Do you offer refunds?",
    topic: "Working with us",
    answer:
      "Due to the nature of custom work, deposits are non-refundable once work has begun. If you need to cancel, tell us as soon as you can and we'll explain where things stand.",
  },
  {
    question: "What industries do you work with?",
    topic: "Websites",
    answer:
      "Mostly local UK businesses: plumbers, electricians, mechanics, cleaners, barbers and salons, tutors, small shops and builders. If you are somewhere else or need something larger, ask us about Enterprise.",
  },
  {
    question: "Can I see examples of your work?",
    topic: "Working with us",
    answer:
      "Yes. The Our work section on the home page and the Work page show real websites we have built.",
  },
  {
    topic: "Online stores",
    question: "What is OneSimpleCommerce?",
    answer: "It is our online store product. We build your store around your products and brand, set up payments and delivery, and host and look after it. It costs £479 once to build and £39 a month after that. It is a separate product from the website packages.",
  },
  {
    topic: "Online stores",
    question: "Do you take a cut of my sales?",
    answer: "No. We charge no platform fee on what you sell. You pay Stripe's normal card-processing charge, which goes to Stripe, not to us. The only amounts we charge are the £479 build and the £39 monthly fee.",
  },
  {
    topic: "Online stores",
    question: "Is the £39 a month optional?",
    answer: "No, it is what keeps the store running: hosting, security and updates to the platform. If you only want a brochure website with no shop, the website packages are the better fit.",
  },
  {
    topic: "Online stores",
    question: "Will I be able to run the store myself?",
    answer: "Yes. You get an owner dashboard for products, orders and stock, which works on a phone. You add products, see what needs sending and update stock yourself. If you would rather hand that over, ask us.",
  },
  {
    topic: "Online stores",
    question: "What about VAT and delivery times for a store?",
    answer: "We settle both in the written order before you pay anything, because they depend on your business. We would rather tell you plainly then than give a vague answer now.",
  },
  {
    topic: "Barbers and salons",
    question: "What does the booking system do?",
    answer: "Clients book online, pay a deposit if you want one, and get text reminders. You see the day's chairs, each customer's history and what is coming up. You can try every part of it on the live demo, which uses a made-up shop.",
  },
  {
    topic: "Barbers and salons",
    question: "How much is the booking system?",
    answer: "It is quoted per shop, because a one-chair barber and a six-chair salon need different things. Tell us how you work and we will send a price in writing. There is nothing to pay to ask.",
  },
  {
    topic: "Barbers and salons",
    question: "Will my customers need to download anything?",
    answer: "No. They book from a link on your website or social profile, in the browser on their phone. Nothing to install.",
  },
  {
    topic: "Barbers and salons",
    question: "Can I keep my own website and just add booking?",
    answer: "Usually, yes. Booking can sit behind a button on the site you already have. If your current site is holding you back, we can rebuild it as well. Tell us what you have and we will say which makes sense.",
  },
  {
    topic: "Garages",
    question: "What is the garage platform?",
    answer: "A system for garages and mobile mechanics to send estimates and invoices, record each job and share a tracking link with the customer. It is still in development, so we take enquiries and quote per business rather than selling it off the shelf.",
  },
  {
    topic: "Garages",
    question: "Can I get a website for my garage now?",
    answer: "Yes. Our website packages suit garages and mobile mechanics today, and we have built sites for mobile mechanics. The garage platform can be added when it is ready.",
  },
  {
    topic: "Working with us",
    question: "What happens after I send an enquiry?",
    answer: "We read it, then reply by email with questions or a written quote. Nothing is charged until you have seen the scope and agreed it.",
  },
  {
    topic: "Working with us",
    question: "Who do I actually talk to?",
    answer: "The people who build your site. You deal with us directly by email, not a sales team or a ticket system.",
  },
  {
    topic: "Working with us",
    question: "I do not have any photos or wording. Is that a problem?",
    answer: "No. Most people start without either. We help with the wording, and we will tell you which photos are worth taking so the site does not lean on stock images.",
  },
  {
    topic: "Working with us",
    question: "Do you build in WordPress, Wix or Shopify?",
    answer: "No. Sites are built as custom code on fast hosting, so there is no template to outgrow and no plugin updates to chase. If you are moving off one of those platforms, we can rebuild what you have.",
  },
];

export const FAQ_TOPICS: ("All" | FaqTopic)[] = ["All", "Websites", "Online stores", "Barbers and salons", "Garages", "Working with us"];
