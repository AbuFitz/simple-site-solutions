import { useEffect, useState } from "react";
import { moodForText, type OrbState } from "./SidOrb";

interface M { id: string; role: "user" | "assistant"; content: string; error?: boolean }

/** One place that decides how Sid feels: waiting, answering, reacting to what was said, listening while you type. */
export function useSidMood(msgs: M[], busy: boolean, text: string, started = true): OrbState {
  const last = msgs[msgs.length - 1];
  const [phase, setPhase] = useState<"talk" | "react" | null>(null);
  useEffect(() => {
    if (last?.role !== "assistant") { setPhase(null); return; }
    setPhase("talk");
    const a = window.setTimeout(() => setPhase("react"), 1800);
    const b = window.setTimeout(() => setPhase(null), 5200);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, [last?.id, last?.role]);
  if (busy) return "thinking";
  if (last?.error) return "sad";
  if (text.trim()) return text.length > 40 ? "attentive" : "curious";
  if (phase === "talk") return "talking";
  if (phase === "react") {
    const lastUser = [...msgs].reverse().find((m) => m.role === "user");
    return (lastUser && moodForText(lastUser.content)) || "happy";
  }
  return started ? "idle" : "idle";
}
