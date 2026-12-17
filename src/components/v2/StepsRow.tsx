import { ArrowRight } from "@/components/icons";

/** Three connected step tiles: a big numeral, a title and one line. Theme-aware, no timeline rail. */
export function StepsRow({ eyebrow, title, lede, steps }: { eyebrow: string; title: string; lede?: string; steps: [string, string][] }) {
  return (
    <section className="stp" aria-label={title}>
      <div className="v-wrap">
        <header className="stp__head">
          <span className="v-eyebrow">{eyebrow}</span>
          <h2 className="h-title">{title}</h2>
          {lede && <p className="v-lede">{lede}</p>}
        </header>
        <ol className="stp__row">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <b className="stp__n" aria-hidden="true">{i + 1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
              {i < steps.length - 1 && <span className="stp__go" aria-hidden="true"><ArrowRight size={18} /></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
