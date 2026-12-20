/**
 * Language-neutral profile facts. Localized text (title, intro, about)
 * lives in src/i18n/translations so both languages stay in one place.
 */
export interface Profile {
  name: string;
  initials: string;
  yearsOfExperience: string;
  links: {
    github: string;
    linkedin: string;
    telegram: string; // full t.me URL
    telegramHandle: string; // display form, e.g. @handle
    email: string;
  };
  /** Resume PDFs in public/cv/, keyed by site language (paths relative to BASE_URL). */
  cv: {
    en: string;
    ru: string;
  };
}

export const profile: Profile = {
  // Display name is localized in src/i18n (t.meta.name); this is the EN default.
  name: 'Dmitry Boksha',
  initials: 'DB',
  yearsOfExperience: '11+',
  links: {
    github: 'https://github.com/ZmicerBoksha',
    linkedin: 'https://www.linkedin.com/in/dmitry-boksha-35b311a2/',
    telegram: 'https://t.me/DmitryBoksha',
    telegramHandle: '@DmitryBoksha',
    email: 'zmicerboksha@gmail.com',
  },
  cv: {
    en: 'cv/dmitry-boksha-cv-en.pdf',
    ru: 'cv/dmitry-boksha-cv-ru.pdf',
  },
};