import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { experience, teaching } from '../data/experience';
import type { ExperienceEntry } from '../data/experience';
import { useI18n } from '../i18n';
import SectionHead from './SectionHead';
import './Experience.css';

/** Responsibilities beyond this count are collapsed behind a toggle. */
const VISIBLE_RESP_COUNT = 5;

export default function Experience() {
  const { t } = useI18n();

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead index="03" title={t.experience.title} />
        <ol className="timeline">
          {experience.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </ol>

        {/* Teaching & mentoring runs alongside engineering work — kept separate. */}
        <div className="teaching-block">
          <h3 className="mono-label teaching-block__title">{t.experience.teachingTitle}</h3>
          <ol className="timeline timeline--teaching">
            {teaching.map((entry) => (
              <ExperienceItem key={entry.id} entry={entry} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const { t } = useI18n();
  const content = t.experience.content[entry.id];
  const hasMultiplePositions = entry.positions.length > 1;

  return (
    <li className="timeline__item">
      <div className="timeline__marker" aria-hidden="true" />
      <div className="timeline__content">
        <p className="timeline__period">{entry.range}</p>
        <h3 className="timeline__company">{entry.company}</h3>

        {hasMultiplePositions ? (
          <ol className="timeline__progression">
            {entry.positions.map((position, i) => (
              <li key={position.id} className="timeline__position">
                {i > 0 && (
                  <span className="timeline__promotion" aria-hidden="true">
                    <span className="timeline__promotion-line" />
                    <span className="timeline__promotion-label">{t.experience.promotedTo}</span>
                  </span>
                )}
                <div className="timeline__position-row">
                  <span className="timeline__role">{t.experience.positions[position.id]}</span>
                  <span className="timeline__position-period">{position.period}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="timeline__role">{t.experience.positions[entry.positions[0].id]}</p>
        )}

        {content?.context && <p className="timeline__summary">{content.context}</p>}

        {content?.details && content.detailsLabel && (
          <div className="timeline__details">
            <p className="mono-label mono-label--plain">{content.detailsLabel}</p>
            <ul>
              {content.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        )}

        {content?.responsibilities && content.responsibilities.length > 0 && (
          <ResponsibilityList items={content.responsibilities} />
        )}
      </div>
    </li>
  );
}

function ResponsibilityList({ items }: { items: string[] }) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const collapsible = items.length > VISIBLE_RESP_COUNT;
  const visible = expanded || !collapsible ? items : items.slice(0, VISIBLE_RESP_COUNT);

  return (
    <div className="timeline__resp">
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {collapsible && (
        <button
          type="button"
          className="timeline__resp-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? t.experience.showLess : t.experience.showMore}
          <ChevronDown size={14} aria-hidden="true" className={expanded ? 'is-flipped' : ''} />
        </button>
      )}
    </div>
  );
}