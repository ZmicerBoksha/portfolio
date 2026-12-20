import { skillCategories, skillsByCategory } from '../data/skills';
import { useI18n } from '../i18n';
import SectionHead from './SectionHead';
import './Skills.css';

export default function Skills() {
  const { t } = useI18n();

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead index="05" title={t.skills.title} />
        <div className="skills-grid">
          {skillCategories.map((category, i) => (
            <div
              key={category.id}
              className={`skill-group ${category.primary ? 'skill-group--primary' : ''}`}
            >
              <p className="skill-group__index">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="skill-group__title">{t.skills.categories[category.id]}</h3>
              <ul className="skill-group__list">
                {skillsByCategory[category.id].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}