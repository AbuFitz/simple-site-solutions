import { Link } from "react-router-dom";

const shots = import.meta.glob("@/assets/marquee/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const src = (k: string) => Object.entries(shots).find(([p]) => p.endsWith(`/${k}.webp`))?.[1] ?? "";

type Item = { key: string; name: string; to: string; kind: "d" | "m" };
const mk = (key: string, name: string, to: string, kind: "d" | "m"): Item => ({ key: `${key}-${kind}`, name, to, kind });
const W = (s: string, n: string, to = `/work/${s}`) => [mk(s, n, to, "d"), mk(s, n, to, "m")] as const;

const [pd, pm] = W("pokepiece-tcg", "PokePieceTCG");
const [gd, gm] = W("graceful-divine-melts", "Graceful Divine Melts");
const [fd, fm] = W("fixnow-mechanics", "FixNow Mechanics");
const [sd, sm] = W("fixnow-shop", "FixNow Mechanics Shop");
const [rd, rm] = W("readysold", "ReadySold");
const [bd, bm] = W("stonebridge", "Stonebridge Construction");
const [td, tm] = W("true-to-detail", "True To Detail");
const [ld, lm] = W("brightlearn", "BrightLearn Tutoring", "/work/brightlearn-tutoring");
const [ad, am] = W("arf-mods", "ARF Mods");
const [hd, hm] = W("barber-demo", "Halden & Co. barber demo", "/demo");

// Desktop and phone shots, interleaved so the two rows never line up the same way twice.
const TOP: Item[] = [hd, pm, gd, fm, rd, tm, bd, lm, ad, sm];
const BOTTOM: Item[] = [gm, td, hm, fd, am, ld, pd, rm, sd, bm];

function Row({ items, dir }: { items: Item[]; dir: "left" | "right" }) {
  const loop = [...items, ...items];
  return (
    <div className="mq__row" data-dir={dir}>
      <ul className="mq__track">
        {loop.map((it, i) => (
          <li key={`${it.key}-${i}`} className={`mq__c mq__c--${it.kind}`} aria-hidden={i >= items.length ? "true" : undefined}>
            <Link to={it.to} tabIndex={i >= items.length ? -1 : 0} aria-label={`${it.name}, ${it.kind === "d" ? "desktop" : "mobile"} view`}>
              <img src={src(it.key)} alt="" width={it.kind === "d" ? 1600 : 780} height={it.kind === "d" ? 1000 : 1688} loading="lazy" decoding="async" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of real client sites, desktop and phone side by side: the top row drifts left, the bottom row drifts right. */
export function Marquee() {
  return (
    <div className="mq" role="region" aria-label="Sites we have built, desktop and mobile">
      <Row items={TOP} dir="left" />
      <Row items={BOTTOM} dir="right" />
    </div>
  );
}
