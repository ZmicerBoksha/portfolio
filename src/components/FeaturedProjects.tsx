import { featuredProjects } from '../data/projects';
import { useI18n } from '../i18n';
import ProjectCover from './ProjectCover';
import SectionHead from './SectionHead';
import './FeaturedProjects.css';

export default function FeaturedProjects() {
  const { t } = useI18n();

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead index="02" title={t.projects.featuredTitle} />
        <div className="featured-list">
          {featuredProjects.map((project, i) => {
            const content = t.projects.content[project.id];
            return (
              <article key={project.id} className={`featured-card ${i % 2 === 1 ? 'featured-card--flip' : ''}`}>
                <ProjectCover variant={project.cover} />
                <div className="featured-card__body">
                  <p className="featured-card__meta">{project.dates}</p>
                  <h3 className="featured-card__title">
                    {project.company} — {project.title}
                  </h3>
                  <p className="featured-card__desc">{content.description}</p>

                  {content.role && <p className="featured-card__role">{content.role}</p>}

                  {content.responsibilities && (
                    <>
                      <p className="mono-label mono-label--plain featured-card__resp-label">
                        {t.projects.responsibilitiesLabel}
                      </p>
                      <ul className="featured-card__resp">
                        {content.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {project.technologies.length > 0 && (
                    <ul className="tags" aria-label={t.projects.technologiesLabel(project.title)}>
                      {project.technologies.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}