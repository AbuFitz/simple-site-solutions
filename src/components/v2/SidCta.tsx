import { FormEvent, Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, RotateCcw, X } from "@/components/icons";
import { useSidPalette } from "@/components/v2/sidPalette";
import { SidOrb } from "./SidOrb";
import { ShaderGradient } from "./ShaderGradient";
import { useSidMood } from "./useSidMood";

const CHIPS = ["How much does a website cost?", "What do you build?", "Can you help with my Shopify store?", "Do you do booking for barbers?", "What happens after I get in touch?"];

/** Opens the real side chat (Sid) from anywhere on the page. */
export const openSid = () => window.dispatchEvent(new CustomEvent("oss-open-chat"));

interface Action { label: string; href: string }
interface Msg { id: string; role: "user" | "assistant"; content: string; actions?: Action[]; error?: boolean }
const uid = () => Math.random().toString(36).slice(2, 10);

/** Renders **bold** and [label](/internal-path) only. Everything else is plain text. */
function Rich({ text, onNav }: { text: string; onNav: () => void }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[a-z0-9\-/]*\)|\*\*[^*]+\*\*)/gi);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)$/i);
        if (link) return <Link key={i} to={link[2]} onClick={onNav}>{link[1]}</Link>;
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** The adviser itself: a full-focus conversation that answers in place, points to the right page and hands over to a person when needed. */
function Adviser({ first, chips, contact, onClose }: { first: string; chips: string[]; contact: { to: string; label: string }; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);
  const started = msgs.length > 0;
  const mood = useSidMood(msgs, busy, text, started);
  const palette = useSidPalette();

  const send = async (raw: string, base: Msg[] = msgs) => {
    const content = raw.trim().slice(0, 500);
    if (!content || busy) return;
    const next: Msg[] = [...base, { id: uid(), role: "user", content }];
    setMsgs(next);
    setText("");
    setBusy(true);
    abort.current?.abort();
    const ctl = new AbortController();
    abort.current = ctl;
    try {
      const history = next.filter((m) => !m.error).slice(-12).map((m) => ({ role: m.role, content: m.content }));
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history }), signal: ctl.signal });
      const j = (await r.json().catch(() => ({}))) as { reply?: string; actions?: Action[]; error?: string };
      if (r.ok && j.reply) setMsgs((m) => [...m, { id: uid(), role: "assistant", content: j.reply!, actions: j.actions }]);
      else setMsgs((m) => [...m, { id: uid(), role: "assistant", error: true, content: j.error || "Something went wrong. Please try again, or talk to us directly.", actions: [{ label: contact.label, href: contact.to }] }]);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setMsgs((m) => [...m, { id: uid(), role: "assistant", error: true, content: "I could not connect. Check your connection and try again, or talk to us directly.", actions: [{ label: contact.label, href: contact.to }] }]);
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  };

  useEffect(() => {
    if (first) void send(first, []);
    else input.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = prev; abort.current?.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const down = (behavior: ScrollBehavior) => list.current?.scrollTo({ top: list.current.scrollHeight, behavior });
    down(reduce ? "auto" : "smooth");
    // the follow-up row mounts after the reply and grows the log: settle on the true bottom once it has
    const t = window.setTimeout(() => down("auto"), 420);
    return () => window.clearTimeout(t);
  }, [msgs, busy, reduce]);

  const submit = (e: FormEvent) => { e.preventDefault(); void send(text); };
  const ease = [0.2, 0.8, 0.2, 1] as const;
  const userMsgs = msgs.filter((m) => m.role === "user");
  const needsHuman = userMsgs.length >= 3 || /\b(price|cost|quote|quoted|custom|bespoke|specific|call|talk|speak|human|person|contact|email|book|start|hire)\b/i.test(userMsgs[userMsgs.length - 1]?.content ?? "") || msgs.some((m) => m.role === "assistant" && (m as { error?: boolean }).error);
  const followups = chips.filter((c) => !msgs.some((m) => m.role === "user" && m.content === c)).slice(0, 3);

  return createPortal(
    <motion.div className="sid-ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div role="dialog" aria-modal="true" aria-label="Ask Sid, the OneSimpleSite adviser" className={`sid-card${started ? " is-chat" : ""}`} initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }} transition={{ duration: 0.45, ease }}>
        <div className="sid-bg" aria-hidden="true"><ShaderGradient colors={palette} /></div>
        <button type="button" className="sid-x" onClick={onClose} aria-label="Close"><X size={20} aria-hidden="true" /></button>
        {started && (
          <button type="button" className="sid-reset" onClick={() => { abort.current?.abort(); setBusy(false); setMsgs([]); }} aria-label="Start again"><RotateCcw size={17} aria-hidden="true" /></button>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {!started ? (
            <motion.div key="intro" className="sid-intro" exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }}>
              <motion.span className="sid-spark" initial={reduce ? false : { scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease }}><SidOrb size={112} state={mood} /></motion.span>
              <p className="sid-eyebrow">Ask Sid</p>
              <h2>How can we help your business?</h2>
              <p className="sid-sub">Sid is the OneSimpleSite adviser. Ask about websites, stores, booking systems, prices or what happens next. For anything specific, a person takes over.</p>
              <div className="sid-chips">
                {chips.map((c, i) => (
                  <motion.button key={c} type="button" onClick={() => void send(c)} initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.45, ease }}>{c}</motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="chat" className="sid-head" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <span className="sid-av" aria-hidden="true"><SidOrb size={44} state={mood} /></span>
              <div><b>Sid</b><span>OneSimpleSite adviser</span></div>
            </motion.div>
          )}
        </AnimatePresence>

        {started && (
          <div className="sid-log" ref={list} role="log" aria-live="polite" aria-label="Conversation">
            {msgs.map((m) => (
              <motion.div key={m.id} className={`sid-m sid-m--${m.role}`} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
                <p className={m.error ? "is-err" : ""}><span className="sr-only">{m.role === "user" ? "You: " : "Sid: "}</span><Rich text={m.content} onNav={onClose} /></p>
                {m.actions && m.actions.length > 0 && (
                  <div className="sid-acts">{m.actions.map((a) => <Link key={a.href + a.label} to={a.href} onClick={onClose}>{a.label}<ArrowUp size={14} aria-hidden="true" /></Link>)}</div>
                )}
              </motion.div>
            ))}
            {busy && <div className="sid-m sid-m--assistant" role="status"><p className="sid-typing" aria-label="Sid is typing"><i /><i /><i /></p></div>}
            {!busy && (
              <motion.div className="sid-follow is-row" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                {followups.map((c) => <button key={c} type="button" onClick={() => void send(c)}>{c}</button>)}
              </motion.div>
            )}
          </div>
        )}

        <div className="sid-row">
        <form className="sid-in" onSubmit={submit}>
          <label className="sr-only" htmlFor="sid-adv-q">Your question for Sid</label>
          <textarea id="sid-adv-q" ref={input} rows={1} value={text} maxLength={500} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(text); } }} placeholder={started ? "Ask a follow-up…" : "Ask about a website, a store or a booking system…"} />
          <button type="submit" disabled={!text.trim() || busy} aria-label="Send message"><ArrowUp size={18} aria-hidden="true" /></button>
        </form>
        <AnimatePresence>{needsHuman && started && <motion.span className="sid-talk-wrap" initial={reduce ? false : { opacity: 0, x: 12, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}><Link to={contact.to} onClick={onClose} className="sid-talk">{contact.label}</Link></motion.span>}</AnimatePresence>
        </div>
        <p className="sid-note">Sid can make mistakes. Prices and promises are confirmed in writing by the team.</p>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

/** A call to action that works: ask here and Sid answers in a focused conversation, with links to the right pages and a person one tap away. */
export function SidCta({ title = "Ask Sid anything.", lede = "Sid is our adviser. Ask about prices, what we build or how it works. For anything specific, talk to us.", contact = { to: "/contact", label: "Talk to us" }, chips = CHIPS, goText }: { goText?: string; title?: string; lede?: string; contact?: { to: string; label: string }; chips?: string[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<null | string>(null);
  const begin = (s: string) => { setOpen(s); setQ(""); };
  return (
    <section className="v-sec v-dark sidcta" aria-label="Ask Sid">
      <div className="v-wrap">
        <SidOrb size={88} className="sidcta__orb" state={q ? "curious" : "idle"} />
        <h2 className="sidcta__h">{title}</h2>
        <p className="sidcta__l">{lede}</p>
        <form className="sidcta__box" onSubmit={(e) => { e.preventDefault(); begin(q.trim()); }}>
          <label className="sr-only" htmlFor="sid-q">Your question for Sid</label>
          <textarea id="sid-q" rows={3} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); begin(q.trim()); } }} placeholder="Ask about a website, a store or a booking system…" />
          <div className="sidcta__bar"><span>Sid · OneSimpleSite adviser</span><button type="submit" aria-label="Ask Sid"><ArrowUp size={18} aria-hidden="true" /></button></div>
        </form>
        <div className="sidcta__chips">{chips.slice(0, 4).map((c) => <button key={c} type="button" onClick={() => begin(c)}>{c}</button>)}</div>
        <p className="sidcta__go"><Link to={contact.to}>{goText ?? `${contact.label} instead`}</Link></p>
      </div>
      <AnimatePresence>{open !== null && <Adviser key="adv" first={open} chips={chips} contact={contact} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
