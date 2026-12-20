import { useI18n } from '../i18n';
import SectionHead from './SectionHead';
import './About.css';

export default function About() {
  const { t } = useI18n();
  const [lede, ...rest] = t.about.paragraphs;

  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHead index="01" title={t.about.title} />
        <div className="about__grid">
          <p className="about__lede">{lede}</p>
          <div className="about__body">
            {rest.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}