import { useEffect, useState } from "react";
import type { OrbState } from "./SidOrb";

interface M { id: string; role: "user" | "assistant"; content: string; error?: boolean }

/** Sid shows how he feels through his eyes only: listening while you type, thinking while he works, talking while he answers, calm otherwise. */
export function useSidMood(msgs: M[], busy: boolean, text: string, started = true): OrbState {
  const last = msgs[msgs.length - 1];
  const [talking, setTalking] = useState(false);
  useEffect(() => {
    if (last?.role !== "assistant" || last.error) { setTalking(false); return; }
    setTalking(true);
    const a = window.setTimeout(() => setTalking(false), Math.min(5200, Math.max(1500, last.content.length * 28)));
    return () => window.clearTimeout(a);
  }, [last?.id, last?.role]);
  if (busy) return "thinking";
  if (last?.error) return "sad";
  if (text.trim()) return "attentive";
  if (talking) return "talking";
  return started ? "idle" : "idle";
}
