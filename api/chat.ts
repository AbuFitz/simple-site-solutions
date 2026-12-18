import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { clientIp, json, originAllowed } from "./_lib/http.js";
import { rateLimit } from "./_lib/rateLimit.js";
import { KNOWLEDGE } from "./_lib/chat/knowledge.js";
import { classify, retrieve } from "./_lib/chat/retrieve.js";
import { MAX_MESSAGE_CHARS, MAX_TURNS, SYSTEM_PROMPT, checkReply, cleanInput, looksLikeInjection, type ChatMessage } from "./_lib/chat/guard.js";
import { siteAnswer } from "./_lib/chat/answer.js";
import { configuredProviders, generate, type ProviderEnv } from "./_lib/chat/providers.js";

export const chatSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(40),
});

export interface ChatAction { label: string; href: string }

const price = () => KNOWLEDGE.find((d) => d.id === "prices")!;
const A = (label: string, href: string): ChatAction => ({ label, href });

/** Answers we give straight from our own data, so the numbers are exact and no model quota is used. */
export function directAnswer(question: string): { reply: string; actions: ChatAction[] } | null {
  switch (classify(question)) {
    case "chitchat":
      return { reply: "Hi, I'm Sid, OneSimpleSite's assistant. I can help with websites, online stores, booking systems for barbers and salons, and garage software: what they are, what they cost and how to start. What would you like to know?", actions: [] };
    case "help":
      return { reply: "Happy to help. I can explain the packages and what they cost, how long a site takes, how online stores and barber and salon booking work, or point you to the team. What are you trying to sort out?", actions: [A("Packages and prices", "/packages"), A("How it works", "/how-it-works"), A("Contact us", "/contact")] };
    case "thanks":
      return { reply: "You're welcome. Is there anything else you'd like to know?", actions: [] };
    case "bye":
      return { reply: "Thanks for stopping by. If you'd like to talk it through, the contact form is the quickest way to reach the team.", actions: [A("Contact us", "/contact")] };
    case "identity":
      return { reply: "I'm Sid, OneSimpleSite's assistant. I'm an automated assistant, not a person, and I answer from what is on this site. For anything specific to your business, the team confirms details by email.", actions: [A("Talk to the team", "/contact")] };
    case "work":
      return { reply: "The Work page shows what we have built, with what each business needed and what we made for it. There is also a live demo of the barber and salon booking system you can try.", actions: [A("See our work", "/work"), A("Try the demo", "/demo")] };
    case "price":
      if (/\b(barber|salon|booking|bookings|shop|store|commerce|garage|mechanic|crm|ecommerce)\b/i.test(question)) return null;
      return { reply: "Our fixed-price packages are Launch at £189 (up to 3 pages) and Growth at £489 (up to 10 pages, with advanced on-page SEO, business email and analytics setup). Online stores through OneSimpleCommerce are £479 to build plus £39 a month, with no platform fee on sales. Booking systems for barbers and salons, and garage software, are quoted after we hear how you work. Enterprise website projects get a tailored quotation.", actions: [A("See packages and prices", "/packages"), A("See all pricing", "/pricing")] };
    case "time":
      return { reply: "We estimate 5 to 7 working days for Launch and 10 to 14 for Growth. That counts from when we have the agreed information, assets and first payment, so late content moves the date. They're estimates, not promises.", actions: [A("How it works", "/how-it-works"), A("Start your project", "/start")] };
    case "human":
      return { reply: "Of course. The quickest way to reach the team is the contact form, or you can email hello@onesimplesite.co.uk. Replies come by email, and I can't promise a time.", actions: [A("Contact us", "/contact")] };
    case "start":
      return { reply: "Brilliant. The project brief takes a few minutes: pick a package, tell us about your business and we reply by email to confirm.", actions: [A("Start your project", "/start"), A("See packages", "/packages")] };
    default:
      return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed" });
  if (!originAllowed(req)) return json(res, 403, { error: "Forbidden" });

  const ip = clientIp(req);
  const rl = rateLimit(`chat:${ip}`, 20, 10 * 60_000);
  if (!rl.ok) {
    res.setHeader("Retry-After", String(rl.retryAfter));
    return json(res, 429, { error: "You've sent a lot of messages. Please wait a few minutes, or use the contact form.", offline: false });
  }

  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) return json(res, 400, { error: "That message couldn't be read." });

  const history: ChatMessage[] = parsed.data.messages.slice(-MAX_TURNS).map((m) => ({ role: m.role, content: cleanInput(m.content) })).filter((m) => m.content);
  // The conversation must end with a user message, and start with one (Gemini requires it).
  while (history.length && history[0].role !== "user") history.shift();
  const last = history[history.length - 1];
  if (!last || last.role !== "user") return json(res, 400, { error: "That message couldn't be read." });
  if (parsed.data.messages[parsed.data.messages.length - 1].content.length > MAX_MESSAGE_CHARS * 4) return json(res, 400, { error: `Please keep messages under ${MAX_MESSAGE_CHARS} characters.` });

  const direct = directAnswer(last.content);
  if (direct) return json(res, 200, { reply: direct.reply, actions: direct.actions, source: "site" });

  // Answer from the site's own text first (search, not a model): free, instant and unable to invent anything.
  const site = siteAnswer(last.content);
  if (site?.confident) return json(res, 200, { reply: site.reply, actions: site.actions, source: "site" });

  if (configuredProviders(process.env as ProviderEnv).length === 0) {
    if (site && site.coverage >= 0.5) return json(res, 200, { reply: `I am not certain I have that exactly, but this is the closest thing on the site: ${site.reply}`, actions: [...site.actions.slice(0, 2), A("Ask the team", "/contact")], source: "site" });
    if (!site || site.coverage < 0.5) return json(res, 200, { reply: "I'm not sure I can answer that one properly. I can help with packages and prices, how long things take, online stores, barber and salon booking, and how to start. For anything else the team will reply by email.", actions: [A("Packages and prices", "/packages"), A("How it works", "/how-it-works"), A("Ask the team", "/contact")], source: "site" });
    return json(res, 503, { error: "The chat assistant is offline right now. You can reach the team through the contact form.", offline: true });
  }

  const top = retrieve(last.content, 3);
  const context = (top.length ? top.map((s) => s.doc) : KNOWLEDGE.filter((d) => d.id === "about" || d.id === "prices")).map((d) => `## ${d.title}\n${d.text}`).join("\n\n");
  const result = await generate(process.env as ProviderEnv, SYSTEM_PROMPT(context, looksLikeInjection(last.content)), history);
  if (!result.ok) {
    // Log the reasons only (never the message), so a bad key or quota problem shows up in Vercel logs.
    console.error("chat providers failed:", result.failures.map((f) => `${f.provider}:${f.reason}`).join(", "));
    return json(res, 503, { error: "I couldn't answer just now. Please try again in a moment, or use the contact form.", offline: false });
  }

  const { reply, replaced } = checkReply(result.text);
  const links = (top[0]?.doc.link ? [top[0].doc.link] : []).map((l) => A(l.label, l.href));
  return json(res, 200, { reply, actions: replaced ? [A("Contact us", "/contact"), A("See packages", "/packages")] : links, source: "ai" });
}
