import { useEffect, useRef, useState } from "react";
import { sourceHeaders } from "@/lib/attribution";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Globe, Loader2, ShoppingBag, MessageCircle, Wrench } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { SITE } from "@/data/site";
import { trackEvent } from "@/lib/track";
import imgDesk from "@/assets/photo/sites-collage.webp";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/store-collage.webp";
import imgVan from "@/assets/photo/garage-work.webp";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const TOPICS = [
  { id: "website", label: "A website", icon: Globe, photo: imgDesk, alt: "Client websites shown in browser windows", ask: { q: "Do you have a website now?", opts: ["No website yet", "Yes, it needs replacing", "Yes, it needs updating"] } },
  { id: "store", label: "An online store", icon: ShoppingBag, photo: imgCeramics, alt: "A FixNow online store on desktop and mobile", ask: { q: "About how many products?", opts: ["Under 20", "20 to 100", "More than 100"] } },
  { id: "booking", label: "Barber or salon booking", icon: CalendarCheck, photo: imgBarbershop, alt: "A barbershop with three chairs", ask: { q: "How many chairs or staff?", opts: ["Just me", "2 to 3", "4 or more"] } },
  { id: "garage", label: "Garage software", icon: Wrench, photo: imgVan, alt: "A mechanic working under a vehicle bonnet", ask: { q: "How big is the team?", opts: ["Just me", "2 to 5", "6 or more"] } },
  { id: "other", label: "Something else", icon: MessageCircle, photo: imgDesk, alt: "Client websites shown in browser windows", ask: { q: "", opts: [] as string[] } },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];
type StepId = "topic" | "detail" | "who" | "message";
const STEP_TITLE: Record<StepId, string> = { topic: "What do you need?", detail: "", who: "Where should we reply?", message: "Anything we should know?" };

export default function Contact() {
  const reduce = useReducedMotion();
  const [params] = useSearchParams();
  const initial = TOPICS.find((x) => x.id === params.get("topic"))?.id ?? null;
  const [topic, setTopic] = useState<TopicId | null>(initial);
  const [stepNo, setStepNo] = useState(initial && initial !== "other" ? 1 : 0);
  const [detail, setDetail] = useState("");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors & { topic?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [failure, setFailure] = useState("");
  const headRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const t = TOPICS.find((x) => x.id === topic) ?? TOPICS[0];

  const steps: StepId[] = topic && t.ask.opts.length === 0 ? ["topic", "who", "message"] : ["topic", "detail", "who", "message"];
  const step = steps[Math.min(stepNo, steps.length - 1)];
  const last = stepNo === steps.length - 1;

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    headRef.current?.focus();
  }, [stepNo]);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = (which: StepId): boolean => {
    const next: Errors & { topic?: string } = {};
    if (which === "topic" && !topic) next.topic = "Choose the one that fits best";
    if (which === "who") {
      if (values.name.trim().length < 2) next.name = "Your name is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter an email address like name@example.com";
    }
    if (which === "message" && values.message.trim().length < 10) next.message = "Tell us a little more (at least 10 characters)";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const go = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate(step)) return;
    if (!last) { setStepNo((n) => n + 1); return; }
    void send(e.currentTarget);
  };

  const send = async (form: HTMLFormElement) => {
    const honeypot = (form.elements.namedItem("company_site") as HTMLInputElement).value;
    setStatus("sending");
    const prefix = `Interested in: ${t.label}${detail ? ` (${t.ask.q} ${detail})` : ""}\n\n`;
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...sourceHeaders() },
        body: JSON.stringify({ ...values, message: (prefix + values.message).slice(0, 2000), company_site: honeypot }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { if (!honeypot) trackEvent("enquiry_sent", { topic: topic ?? "none" }); setStatus("sent"); return; }
      if (r.status === 400 && j.fields) {
        setErrors(j.fields);
        setStepNo(steps.indexOf(j.fields.message ? "message" : "who"));
      }
      setFailure(r.status === 429 ? "Too many attempts. Please wait a few minutes and try again." : j.error || "We couldn't send your message.");
      setStatus("failed");
    } catch {
      setFailure("We couldn't reach the server. Check your connection, or email us directly.");
      setStatus("failed");
    }
  };

  const field = (id: "name" | "email", label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="cf-f">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={values[id]} onChange={set(id)} aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? `${id}-error` : undefined} aria-required {...extra} />
      {errors[id] && <p id={`${id}-error`} role="alert" className="cf-err">{errors[id]}</p>}
    </div>
  );

  const title = step === "detail" ? t.ask.q : STEP_TITLE[step];

  return (
    <Layout>
      <Seo path="/contact" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="cf">
        <div className="v-wrap cf__grid">
          <div className="cf__side">
            <div className="cf__photo">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img key={t.id} src={t.photo} alt={t.alt} initial={reduce ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
              </AnimatePresence>
              <div className="cf__steps">
                <b>What happens next</b>
                <ol>
                  <li><span>1</span>You tell us what you need.</li>
                  <li><span>2</span>We reply by email.</li>
                  <li><span>3</span>You see a written scope and price before anything is built or billed.</li>
                </ol>
              </div>
            </div>
            <ul className="cf__other">
              <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              {SITE.phone && <li><span>Phone</span><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></li>}
            </ul>
          </div>

          <div className="cf__card">
            <h1 className="cf__h">Tell us what you are building.</h1>

            {status === "sent" ? (
              <div role="status" className="cf__done">
                <span><Check size={22} aria-hidden="true" /></span>
                <h2>Message sent</h2>
                <p>Thanks. We'll reply to {values.email} by email.</p>
                <Link className="v-btn" to="/work">See our work <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            ) : (
              <form onSubmit={go} noValidate className="cw">
                <div className="cw__meta">
                  <span>Step {stepNo + 1} of {steps.length}</span>
                  <div className="cw__bar" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepNo + 1} aria-label="Form progress"><i style={{ width: `${((stepNo + 1) / steps.length) * 100}%` }} /></div>
                </div>

                <h2 className="cw__q" ref={headRef} tabIndex={-1}>{title}</h2>

                <div className="cw__body" key={step}>
                  {step === "topic" && (
                    <fieldset className="cw__opts cw__opts--grid">
                      <legend className="sr-only">I am interested in</legend>
                      {TOPICS.map((x) => (
                        <label key={x.id} className={topic === x.id ? "on" : ""}>
                          <input type="radio" name="topic" value={x.id} checked={topic === x.id} onChange={() => { setTopic(x.id); setDetail(""); setErrors({}); }} />
                          <x.icon size={22} aria-hidden="true" /><b>{x.label}</b>
                        </label>
                      ))}
                      {errors.topic && <p role="alert" className="cf-err">{errors.topic}</p>}
                    </fieldset>
                  )}

                  {step === "detail" && (
                    <fieldset className="cw__opts">
                      <legend className="sr-only">{t.ask.q}</legend>
                      {t.ask.opts.map((o) => (
                        <label key={o} className={detail === o ? "on" : ""}>
                          <input type="radio" name="detail" value={o} checked={detail === o} onChange={() => setDetail(o)} /><b>{o}</b>
                        </label>
                      ))}
                      <p className="cw__hint">Optional. It helps us give you a sensible first answer.</p>
                    </fieldset>
                  )}

                  {step === "who" && (
                    <div className="cw__fields">
                      {field("name", "Your name", { autoComplete: "name" })}
                      {field("email", "Email address", { type: "email", autoComplete: "email" })}
                      <p className="cw__hint">We reply by email. We use your details only to reply.</p>
                    </div>
                  )}

                  {step === "message" && (
                    <div className="cf-f">
                      <label htmlFor="message" className="sr-only">Message</label>
                      <textarea id="message" rows={6} value={values.message} onChange={set("message")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} aria-required placeholder="What you do, what is getting in the way, and what you would like to change." />
                      {errors.message && <p id="message-error" role="alert" className="cf-err">{errors.message}</p>}
                    </div>
                  )}
                </div>

                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Leave this empty<input type="text" name="company_site" tabIndex={-1} autoComplete="off" defaultValue="" /></label></div>
                {status === "failed" && (
                  <div role="alert" className="cf-fail">{failure} You can also email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</div>
                )}

                <div className="cw__nav">
                  {stepNo > 0 && <button type="button" className="v-btn" onClick={() => { setErrors({}); setStatus("idle"); setStepNo((n) => n - 1); }}><ArrowLeft size={16} aria-hidden="true" /> Back</button>}
                  <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="v-btn v-btn--pri">
                    {status === "sending" ? (<><Loader2 className="animate-spin" size={16} aria-hidden="true" /> Sending…</>) : last ? "Send message" : (<>Continue <ArrowRight size={16} aria-hidden="true" /></>)}
                  </button>
                </div>
                {last && <p className="cw__fine">See our <Link className="underline underline-offset-2" to="/privacy">privacy policy</Link>.</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
