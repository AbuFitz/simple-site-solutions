import { useEffect, useState } from "react";

const DARK = ["#050606", "#0a0c0b", "#101312", "#171b19", "#202522"];
const LIGHT = ["#ffffff", "#f7f8f7", "#eff1f0", "#e6e9e7", "#dde1df"];

/** Sid's surface is near-black on the dark theme and near-white on the light theme, with a slow tonal drift rather than a colour. */
export function useSidPalette(): string[] {
  const read = () => (typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? LIGHT : DARK);
  const [p, setP] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setP(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    setP(read());
    return () => mo.disconnect();
  }, []);
  return p;
}
