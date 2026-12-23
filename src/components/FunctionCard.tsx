import { Calendar, Clock, Heart, MapPin, Music, Sun } from 'lucide-react';
import type { WeddingFunction } from '../config/wedding';

interface FunctionCardProps {
  fn: WeddingFunction;
  onViewDetails: (fn: WeddingFunction) => void;
  onViewVenue: () => void;
}

function FunctionMotif({ id }: { id: WeddingFunction['id'] }) {
  if (id === 'haldi') {
    return <Sun size={18} strokeWidth={1.5} aria-hidden="true" />;
  }
  if (id === 'sangeet') {
    return <Music size={18} strokeWidth={1.5} aria-hidden="true" />;
  }
  return <Heart size={18} strokeWidth={1.5} aria-hidden="true" />;
}

export function FunctionCard({
  fn,
  onViewDetails,
  onViewVenue,
}: FunctionCardProps) {
  return (
    <article className={`fn-card fn-card--${fn.id}`}>
      <div>
        <div className="fn-card__top">
          <span className="fn-card__meta-badge">
            <span>Celebration {fn.number}</span>
          </span>
          <span className="fn-card__motif">
            <FunctionMotif id={fn.id} />
          </span>
        </div>

        <h3 className="fn-card__title">{fn.name}</h3>
        <p className="fn-card__hindi devanagari">{fn.hindiName}</p>

        <div className="fn-card__datetime">
          <span className="fn-card__datetime-item">
            <Calendar size={14} strokeWidth={1.6} className="fn-card__datetime-icon" aria-hidden="true" />
            <span>
              {fn.date} · {fn.day}
            </span>
          </span>
          <span className="fn-card__datetime-item">
            <Clock size={14} strokeWidth={1.6} className="fn-card__datetime-icon" aria-hidden="true" />
            <span>{fn.time}</span>
          </span>
        </div>

        <p className="fn-card__desc">{fn.descriptionParagraphs.join(' ')}</p>

        <div className="fn-card__dress">
          <div className="fn-card__dress-header">
            <span className="fn-card__dress-label">Dress Code</span>
            <span className="fn-card__swatches" aria-hidden="true">
              {fn.dressCodeSwatches.map((hex) => (
                <span
                  key={hex}
                  className="fn-card__swatch"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </span>
          </div>
          <p className="fn-card__dress-value">{fn.dressCode}</p>
        </div>
      </div>

      <div className="fn-card__footer">
        <button
          type="button"
          className="btn btn--solid btn--sm"
          onClick={() => onViewDetails(fn)}
        >
          View Details
        </button>

        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onViewVenue}
        >
          <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
          <span>View Venue</span>
        </button>
      </div>
    </article>
  );
}
