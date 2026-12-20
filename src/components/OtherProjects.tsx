import { otherProjects } from '../data/projects';
import { useI18n } from '../i18n';
import './OtherProjects.css';

export default function OtherProjects() {
  const { t } = useI18n();

  return (
    <section className="section other-projects" aria-labelledby="other-projects-title">
      <div className="container">
        <h2 className="mono-label" id="other-projects-title">
          {t.projects.otherTitle}
        </h2>
        <ul className="other-list">
          {otherProjects.map((project) => (
            <li key={project.id} className="other-item">
              <div className="other-item__head">
                <h3 className="other-item__title">{project.title}</h3>
                <span className="other-item__dates">{project.dates}</span>
              </div>
              <p className="other-item__desc">{t.projects.content[project.id].description}</p>
              <ul className="tags" aria-label={t.projects.technologiesLabel(project.title)}>
                {project.technologies.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}