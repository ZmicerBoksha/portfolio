import { Mic } from 'lucide-react';
import { speaking } from '../data/experience';
import { useI18n } from '../i18n';
import SectionHead from './SectionHead';
import './Speaking.css';

function formatDate(isoDate: string, lang: string): string {
  return new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${isoDate}T00:00:00`));
}

export default function Speaking() {
  const { lang, t } = useI18n();

  return (
    <section className="section speaking" id="speaking">
      <div className="container">
        <SectionHead index="04" title={t.speaking.title} />
        <ul className="speaking-list">
          {speaking.map((entry) => (
            <li key={entry.id} className="speaking-card">
              <span className="speaking-card__icon" aria-hidden="true">
                <Mic size={20} />
              </span>
              <div className="speaking-card__body">
                <p className="speaking-card__meta">
                  {formatDate(entry.date, lang)} · {entry.event}, {entry.location}
                </p>
                <h3 className="speaking-card__talk">{entry.talk}</h3>
                <dl className="speaking-card__facts">
                  <div>
                    <dt>{t.speaking.roleLabel}</dt>
                    <dd>{t.speaking.speakerRole}</dd>
                  </div>
                  <div>
                    <dt>{t.speaking.eventLabel}</dt>
                    <dd>
                      {entry.event} — {entry.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}