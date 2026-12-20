import { ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import SectionHead from './SectionHead';
import './Contact.css';

/** Strip the protocol for a compact display form of a URL. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function Contact() {
  const { t, lang } = useI18n();

  const channels = [
    { label: t.contact.emailLabel, value: profile.links.email, href: `mailto:${profile.links.email}`, Icon: Mail },
    { label: t.contact.telegramLabel, value: profile.links.telegramHandle, href: profile.links.telegram, Icon: Send },
    { label: t.contact.githubLabel, value: displayUrl(profile.links.github), href: profile.links.github, Icon: Github },
    { label: t.contact.linkedinLabel, value: displayUrl(profile.links.linkedin), href: profile.links.linkedin, Icon: Linkedin },
    {
      label: t.contact.cvLabel,
      value: t.contact.cvValue,
      href: `${import.meta.env.BASE_URL}${profile.cv[lang]}`,
      Icon: Download,
      download: true,
    },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHead index="06" title={t.contact.title} />
        <div className="contact__inner">
          <p className="contact__lede">{t.contact.lede}</p>

          <ul className="contact__channels">
            {channels.map(({ label, value, href, Icon, download }) => (
              <li key={label}>
                <a
                  className="contact__channel"
                  href={href}
                  {...(download ? { download } : {})}
                  {...(!download && href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="contact__channel-label">{label}</span>
                  <span className="contact__channel-value">{value}</span>
                  <ArrowUpRight size={16} aria-hidden="true" className="contact__channel-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}