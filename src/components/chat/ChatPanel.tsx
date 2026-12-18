import { FormEvent, Fragment, KeyboardEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, RotateCcw, X } from "@/components/icons";
import { useSidPalette } from "@/components/v2/sidPalette";
import { SidOrb } from "@/components/v2/SidOrb";
import { ShaderGradient } from "@/components/v2/ShaderGradient";
import { useSidMood } from "@/components/v2/useSidMood";
import { promptsFor } from "@/components/v2/sidPrompts";

interface Action { label: string; href: string }
interface Msg { id: string; role: "user" | "assistant"; content: string; actions?: Action[]; error?: boolean }

const STORE = "oss-sid-chat-v1";
const MAX_CHARS = 500;
const WELCOME: Msg = { id: "welcome", role: "assistant", content: "Hi, I'm Sid. Ask me about websites, online stores, booking systems or garage software, and what they cost." };

const uid = () => Math.random().toString(36).slice(2, 10);

function load(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORE);
    const arr = raw ? (JSON.parse(raw) as Msg[]) : [];
    return Array.isArray(arr) && arr.length ? arr.slice(-40) : [WELCOME];
  } catch {
    return [WELCOME];
  }
}

/** Renders **bold** and [label](/internal-path) only. Everything else is plain text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[a-z0-9\-/]*\)|\*\*[^*]+\*\*)/gi);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)$/i);
        if (link) return <Link key={i} to={link[2]} className="font-semibold underline underline-offset-2">{link[1]}</Link>;
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

export default function ChatPanel({ open, onClose, ask }: { open: boolean; onClose: () => void; ask?: { q: string; n: number } }) {
  const [msgs, setMsgs] = useState<Msg[]>(load);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches);
  const [box, setBox] = useState<{ top: number; height: number } | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-40)));
    } catch {
      /* private mode: the chat still works, it just won't be remembered */
    }
  }, [msgs]);

  // Phone layout follows the visual viewport, so the composer stays above the on-screen keyboard.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const onMq = () => setMobile(mq.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);
  useEffect(() => {
    if (!open || !mobile) {
      setBox(null);
      return;
    }
    const vv = window.visualViewport;
    const sync = () => vv && setBox({ top: vv.offsetTop, height: vv.height });
    sync();
    vv?.addEventListener("resize", sync);
    vv?.addEventListener("scroll", sync);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      vv?.removeEventListener("resize", sync);
      vv?.removeEventListener("scroll", sync);
      document.body.style.overflow = prev;
    };
  }, [open, mobile]);

  useEffect(() => {
    if (!open) return;
    if (mobile) closeBtn.current?.focus();
    else input.current?.focus();
  }, [open, mobile]);

  useLayoutEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy, open, box]);

  useEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [text, open]);

  // Escape closes even when focus has fallen to the page (for example after a suggestion chip disappears).
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onDoc);
    return () => document.removeEventListener("keydown", onDoc);
  }, [open, onClose]);

  // Tab stays inside the dialog while it is open.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Tab" && panel.current) {
      const f = [...panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),textarea:not([disabled])')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const send = useCallback(
    async (raw: string) => {
      const content = raw.trim().slice(0, MAX_CHARS);
      if (!content || busy || offline) return;
      const next: Msg[] = [...msgs, { id: uid(), role: "user", content }];
      setMsgs(next);
      setText("");
      setBusy(true);
      abort.current?.abort();
      const ctl = new AbortController();
      abort.current = ctl;
      try {
        const history = next.filter((m) => m.id !== "welcome" && !m.error).slice(-12).map((m) => ({ role: m.role, content: m.content }));
        const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history }), signal: ctl.signal });
        const j = (await r.json().catch(() => ({}))) as { reply?: string; actions?: Action[]; error?: string; offline?: boolean };
        if (r.ok && j.reply) {
          setMsgs((m) => [...m, { id: uid(), role: "assistant", content: j.reply!, actions: j.actions }]);
        } else {
          if (j.offline) setOffline(true);
          setMsgs((m) => [...m, { id: uid(), role: "assistant", error: true, content: j.error || "Something went wrong. Please try again, or use the contact form.", actions: [{ label: "Contact us", href: "/contact" }] }]);
        }
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setMsgs((m) => [...m, { id: uid(), role: "assistant", error: true, content: "I couldn't connect. Check your connection and try again, or use the contact form.", actions: [{ label: "Contact us", href: "/contact" }] }]);
      } finally {
        setBusy(false);
        if (!mobile) input.current?.focus();
      }
    },
    [msgs, busy, offline, mobile],
  );

  // A question handed over by a nudge or a page button is asked as soon as the panel is open, once.
  const asked = useRef(0);
  useEffect(() => {
    if (open && ask && ask.n !== asked.current && !busy) { asked.current = ask.n; void send(ask.q); }
  }, [open, ask, busy, send]);

  const reset = () => {
    abort.current?.abort();
    setBusy(false);
    setOffline(false);
    setMsgs([WELCOME]);
    setText("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(text);
  };
  const onTextKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(text);
    }
  };

  const fresh = msgs.length === 1 && msgs[0].id === "welcome";
  const { pathname } = useLocation();
  const prompts = promptsFor(pathname);
  const mood = useSidMood(msgs.filter((m) => m.id !== "welcome"), busy, text, !fresh);
  const palette = useSidPalette();
  // On phones the panel fills the visual viewport and its shadow paints the rest of the screen solid, so no page shows through around the keyboard.
  const style = mobile && box ? { top: box.top, height: box.height } : undefined;

  return (
    <div
      ref={panel}
      id="sid-chat"
      role="dialog"
      aria-label="Chat with Sid, the OneSimpleSite assistant"
      aria-modal={mobile ? "true" : undefined}
      hidden={!open}
      onKeyDown={onKeyDown}
      style={style}
      className={`sid-card sid-panel ${mobile ? "is-sheet" : ""} ${open ? "is-open" : ""}`}
    >
      {open && <div className="sid-bg" aria-hidden="true"><ShaderGradient colors={palette} /></div>}
      <header className="sid-phead">
        <span className="sid-av" aria-hidden="true"><SidOrb size={56} state={mood} /></span>
        <div className="sid-phead__t"><p>Sid</p><p>OneSimpleSite assistant</p></div>
        <button type="button" onClick={reset} aria-label="Start a new chat" className="sid-ic"><RotateCcw size={17} aria-hidden="true" /></button>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close chat" className="sid-ic sid-ic--x"><X size={19} aria-hidden="true" /></button>
      </header>

      <div ref={list} role="log" aria-live="polite" aria-label="Conversation" className="sid-log">
        {msgs.map((m) => (
          <div key={m.id} className={`sid-m sid-m--${m.role}`}>
            <p className={m.error ? "is-err" : ""}>
              <span className="sr-only">{m.role === "user" ? "You: " : "Sid: "}</span>
              <Rich text={m.content} />
            </p>
            {m.actions && m.actions.length > 0 && (
              <div className="sid-acts">
                {m.actions.map((a) => (
                  <Link key={a.href + a.label} to={a.href} onClick={onClose}>{a.label}</Link>
                ))}
              </div>
            )}
          </div>
        ))}
        {fresh && (
          <div className="sid-follow is-list" aria-label="Suggested questions">
            {prompts.map((p) => (
              <button key={p} type="button" onClick={() => void send(p)}>{p}</button>
            ))}
          </div>
        )}
        {busy && (
          <div className="sid-m sid-m--assistant" role="status">
            <span className="sr-only">Sid is typing</span>
            <p className="sid-typing" aria-hidden="true"><i /><i /><i /></p>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="sid-pform" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        {offline ? (
          <p className="sid-off">Chat is offline right now. <Link to="/contact" onClick={onClose}>Use the contact form</Link> and we'll reply by email.</p>
        ) : (
          <div className="sid-in">
            <label htmlFor="sid-input" className="sr-only">Message Sid</label>
            <textarea id="sid-input" ref={input} rows={1} value={text} maxLength={MAX_CHARS} onChange={(e) => setText(e.target.value)} onKeyDown={onTextKey} placeholder="Ask a question" enterKeyHint="send" autoComplete="off" />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send message"><ArrowUp size={18} aria-hidden="true" /></button>
          </div>
        )}
        <p className="sid-note">
          AI can get things wrong. Don't share passwords or card details. <Link to="/privacy" onClick={onClose}>Privacy</Link>
          {text.length > 400 && <span className="tabular-nums"> {MAX_CHARS - text.length} left</span>}
        </p>
      </form>
    </div>
  );
}
