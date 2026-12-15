import Link from 'next/link';
import { business, directions } from '@/lib/business';

// Directions to the shop, shown the same way everywhere.
export function Directions({ full = false }: { full?: boolean }) {
  const { lat, lng } = business.coordinates;
  return (
    <div className="directions">
      <ol className="dir-steps">
        {business.entrance.steps.map((s, i) => (
          <li key={s}><span className="dir-n" aria-hidden="true">{i + 1}</span><span>{s}</span></li>
        ))}
      </ol>
      <div className="dir-side">
        {!full && (
          <iframe
            className="dir-map" title={`Map of ${business.name}, ${business.address.line}`} loading="lazy"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.004}%2C${lat - 0.0022}%2C${lng + 0.004}%2C${lat + 0.0022}&layer=mapnik&marker=${lat}%2C${lng}`}
          />
        )}
        <p><strong>{business.address.line}</strong><br />{business.address.locality}, {business.address.postcode}</p>
        <p className="small muted">{business.entrance.access}</p>
        <div className="dir-actions">
          <a className="btn btn-primary" href={directions.googleMaps} target="_blank" rel="noopener noreferrer">Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span></a>
          <a className="btn btn-ghost" href={`tel:${business.phone.tel}`}>Call {business.phone.display}</a>
          {!full && <Link className="link-arrow" href="/visit#rear-entrance">Full directions <span aria-hidden="true">→</span></Link>}
        </div>
      </div>
    </div>
  );
}
