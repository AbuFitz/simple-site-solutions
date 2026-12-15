import { VERTICALS } from "../lib/verticals";
import type { Vertical } from "../lib/types";

export function Logo({ vertical, compact = false }: { vertical: Vertical; compact?: boolean }) {
  const cfg = VERTICALS[vertical];
  return (
    <span className="logo" style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <img src="/logo-mark.svg" width={compact ? 30 : 38} height={compact ? 30 : 38} alt="" />
      {!compact && (
        <span style={{ display: "grid", lineHeight: 1 }}>
          <span className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "0.14em" }}>HALDEN</span>
          <span style={{ fontSize: 10.5, letterSpacing: "0.34em", color: "var(--brass)", marginTop: 5, textTransform: "uppercase" }}>&amp; Co. {cfg.descriptor}</span>
        </span>
      )}
    </span>
  );
}
