import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import './Hero.css';

const coreStack = ['React', 'TypeScript', 'JavaScript', 'Next.js'];
const alsoWorkingWith = ['Redux', 'MobX', 'Vite', 'Webpack', 'Jest', 'Node.js'];

export default function Hero() {
  const { t, lang } = useI18n();

  return (
    <section className="hero" id="top">
      {/* Meta bar */}
      <div className="hero__meta">
        <div className="container hero__meta-inner">
          <span>
            {t.person.name.toUpperCase()} / {t.hero.bylineRole.toUpperCase()}
          </span>
          <span className="hero__meta-right">
            <span className="dot" aria-hidden="true" />
            {profile.yearsOfExperience} {t.hero.yearsLabel.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="container hero__grid">
        {/* Left: statement */}
        <div className="hero__lead">
          <p className="mono-label">{t.hero.bylineRole}</p>
          <h1 className="hero__title">
            {t.hero.titleLine1}
            <br />
            <em>{t.hero.titleAccent}</em>
          </h1>

          <p className="hero__byline">
            <span className="hero__byline-dash" aria-hidden="true" />
            {t.person.name} · {t.hero.bylineRole}
          </p>

          <p className="hero__intro">{t.hero.intro}</p>

          <div className="hero__actions">
            <a className="btn btn-primary" href="#projects">
              {t.hero.ctaPrimary} <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.links.email}`}>
              {t.hero.ctaSecondary} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              className="btn btn-ghost"
              href={`${import.meta.env.BASE_URL}${profile.cv[lang]}`}
              download
            >
              {t.hero.cvButton} <Download size={15} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__socials" aria-label={t.hero.socialsLabel}>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                <Github size={18} />
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </li>
            <li>
              <a href={profile.links.telegram} target="_blank" rel="noreferrer noopener" aria-label="Telegram">
                <Send size={18} />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.links.email}`} aria-label={t.contact.emailLabel}>
                <Mail size={18} />
              </a>
            </li>
          </ul>
        </div>

        {/* Right: stack index panel */}
        <aside className="hero__panel" aria-label={t.hero.coreStack}>
          <div className="hero__panel-head">
            <span>{t.hero.coreStack}</span>
            <span className="hero__panel-index">01—04</span>
          </div>
          <ol className="hero__stack-list">
            {coreStack.map((tech, i) => (
              <li key={tech}>
                <span className="hero__stack-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="hero__stack-name">{tech}</span>
                <span className="hero__stack-line" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="hero__panel-foot">
            <span className="mono-label mono-label--plain">{t.hero.alsoWorkingWith}</span>
            <p>{alsoWorkingWith.join(' · ')}</p>
          </div>
        </aside>
      </div>

      {/* Stats row */}
      <div className="container hero__stats">
        <div className="hero__stat">
          <span className="hero__stat-value">{profile.yearsOfExperience}</span>
          <span className="hero__stat-label">{t.hero.yearsLabel}</span>
        </div>
        <div className="hero__stat">
          <span className="hero__stat-value hero__stat-value--text">{t.hero.stackStatValue}</span>
          <span className="hero__stat-label">{t.hero.stackStatLabel}</span>
        </div>
        <div className="hero__stat">
          <span className="hero__stat-value hero__stat-value--text">{t.hero.domainStatValue}</span>
          <span className="hero__stat-label">{t.hero.domainStatLabel}</span>
        </div>
      </div>
    </section>
  );
}