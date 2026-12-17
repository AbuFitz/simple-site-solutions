import type { ReactNode } from "react";

export type StackItem = { kicker: string; title: string; body: string; img: string; widget: ReactNode; chip?: string; pos?: string };

/** Scroll-stacking cards: each card sticks under the header and the previous one recedes. CSS only. */
export function StickyStack({ items, label }: { items: StackItem[]; label: string }) {
  return (
    <div className="ss" role="list" aria-label={label}>
      {items.map((it, i) => (
        <article className="ss__card" role="listitem" key={it.title} style={{ ["--i" as string]: i }}>
          <div className="ss__copy">
            <small>{it.kicker}</small>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </div>
          <div className="ss__media">
            <img src={it.img} alt="" loading="lazy" decoding="async" style={{ objectPosition: it.pos ?? "center" }} />
            {it.chip && <span className="ss__chip">{it.chip}</span>}
            <div className="ss__widget">{it.widget}</div>
          </div>
        </article>
      ))}
    </div>
  );
}
