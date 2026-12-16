
const shots = import.meta.glob("@/assets/marquee/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const src = (k: string) => Object.entries(shots).find(([p]) => p.endsWith(`/${k}.webp`))?.[1] ?? "";

type Item = { key: string; name: string; to: string; kind: "d" | "m"; tint: string; type: string };
// Frame colour and plain label per project. The label states what the site is, nothing more.
const META: Record<string, [string, string]> = {
  "pokepiece-tcg": ["#c9352f", "Online shop"], "graceful-divine-melts": ["#f2b3c6", "Online shop"], "fixnow-mechanics": ["#e8a800", "Business site"],
  "fixnow-shop": ["#1f2733", "Online shop"], readysold: ["#2f5bd6", "Business site"], stonebridge: ["#b8955a", "Business site"],
  "true-to-detail": ["#16406e", "Business site"], brightlearn: ["#5b3fd6", "Business site"], "arf-mods": ["#2a2a2e", "Online shop"],
  "barber-demo": ["#10402f", "Booking demo"], wedsent: ["#18306e", "Invitation site"],
};
const mk = (key: string, name: string, to: string, kind: "d" | "m"): Item => ({ key: `${key}-${kind}`, name, to, kind, tint: META[key]?.[0] ?? "#222", type: META[key]?.[1] ?? "" });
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
// Wedsent appears here only as a picture: no case study or page of its own.
const [wd, wm] = W("wedsent", "Wedsent", "");

// Desktop and phone shots, interleaved so the two rows never line up the same way twice.
const TOP: Item[] = [hd, pm, gd, wm, fm, rd, tm, bd, lm, ad, sm];
const BOTTOM: Item[] = [gm, td, hm, fd, am, ld, wd, pd, rm, sd, bm];

function Row({ items, dir }: { items: Item[]; dir: "left" | "right" }) {
  const loop = [...items, ...items];
  return (
    <div className="mq__row" data-dir={dir}>
      <ul className="mq__track">
        {loop.map((it, i) => (
          <li key={`${it.key}-${i}`} className={`mq__c mq__c--${it.kind}`} style={{ ["--tint" as string]: it.tint }}>
            <img src={src(it.key)} alt="" width={it.kind === "d" ? 1600 : 780} height={it.kind === "d" ? 1000 : 1688} loading="lazy" decoding="async" draggable={false} />
            {it.kind === "d" && <span className="mq__card"><b>{it.name}</b><small>{it.type}</small></span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of real client sites, desktop and phone side by side: the top row drifts left, the bottom row drifts right. */
export function Marquee() {
  return (
    <div className="mq" role="img" aria-label="Sites we have built, shown on desktop and mobile">
      <Row items={TOP} dir="left" />
      <Row items={BOTTOM} dir="right" />
    </div>
  );
}
