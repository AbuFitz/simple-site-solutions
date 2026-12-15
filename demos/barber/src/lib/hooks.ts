import { useEffect, useMemo, useState } from "react";
import { addDays, startOfDay } from "date-fns";
import { demoNow, useDemo } from "./store";
import { slotsForDay, type Slot } from "./availability";
import type { DemoState } from "./types";

/** Re-renders on a timer so "now" lines and countdowns stay current. */
export function useNow(everyMs = 30000) {
  const [, set] = useState(0);
  useEffect(() => {
    const t = setInterval(() => set((n) => n + 1), everyMs);
    return () => clearInterval(t);
  }, [everyMs]);
  return demoNow();
}

export const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));

/** The first free slot across the next 14 days for a service (default: the quickest). */
export function useNextFree(serviceId?: string): { slot: Slot; day: Date } | null {
  const s = useDemo((x) => x);
  const now = useNow(60000);
  return useMemo(() => nextFree(s, now, serviceId), [s, serviceId, now.getHours(), now.getMinutes()]); // eslint-disable-line react-hooks/exhaustive-deps
}

export function nextFree(s: DemoState, now: Date, serviceId?: string) {
  const service = s.services.find((x) => x.id === serviceId) ?? [...s.services].sort((a, b) => a.mins - b.mins)[0];
  for (let i = 0; i < 14; i++) {
    const day = addDays(startOfDay(now), i);
    const slots = slotsForDay({ day, staffId: "any", service, state: s, now });
    if (slots.length) return { slot: slots[0], day };
  }
  return null;
}
