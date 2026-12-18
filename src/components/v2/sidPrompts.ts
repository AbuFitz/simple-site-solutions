/** Suggested questions that fit the page the visitor is on. */
const SETS: [RegExp, string[]][] = [
  [/^\/solutions\/commerce/, ["How much does an online store cost?", "What are the monthly fees?", "Can you move my store over?"]],
  [/^\/solutions\/garages/, ["What does garage software do?", "Can customers book online?", "How are quotes and invoices handled?"]],
  [/^\/solutions\/barbers-salons|^\/demo|^\/small-jobs/, ["How do deposits work?", "Do you do text reminders?", "What does the booking system cost?"]],
  [/^\/solutions\/(shopify|ionos)/, ["Can you fix my existing site?", "Do you work on Shopify stores?", "How do I get help?"]],
  [/^\/domains|^\/guides\/how-to-choose/, ["Can I use my own domain?", "Do you set up business email?", "Who owns the domain?"]],
  [/^\/(packages|pricing)/, ["Which package should I choose?", "What is included in every package?", "How long does it take?"]],
  [/^\/faq/, ["Do you offer SEO?", "What happens after I get in touch?", "Can I change things after launch?"]],
  [/^\/work/, ["Can you build something like this?", "How much would a site like this cost?", "How long does it take?"]],
];
export const DEFAULT_PROMPTS = ["What do packages cost?", "How long does it take?", "What is included?"];
export const promptsFor = (path: string) => SETS.find(([re]) => re.test(path))?.[1] ?? DEFAULT_PROMPTS;
