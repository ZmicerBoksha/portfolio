/**
 * Shape of the translation dictionary. Both en.ts and ru.ts must satisfy it,
 * so TypeScript guarantees the two languages stay in sync.
 */
export interface Translations {
  /** Localized display name — company, product and tech names stay untranslated. */
  person: {
    name: string;
  };

  meta: {
    htmlLang: string;
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };

  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    speaking: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string; // aria-label for the language switcher group
  };

  hero: {
    titleLine1: string;
    titleAccent: string;
    bylineRole: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    cvButton: string; // download-CV button label
    coreStack: string;
    alsoWorkingWith: string;
    yearsLabel: string;
    stackStatValue: string;
    stackStatLabel: string;
    domainStatValue: string;
    domainStatLabel: string;
    socialsLabel: string;
  };

  about: {
    title: string;
    paragraphs: string[];
  };

  projects: {
    featuredTitle: string;
    otherTitle: string;
    technologiesLabel: (projectName: string) => string;
    responsibilitiesLabel: string; // label above the responsibility list on featured cards
    /** Keyed by project id. */
    content: Record<
      string,
      {
        description: string;
        role?: string; // contribution / role line shown on featured cards
        responsibilities?: string[];
      }
    >;
  };

  experience: {
    title: string;
    showMore: string;
    showLess: string;
    promotedTo: string; // label shown on the progression connector
    teachingTitle: string; // separate "Teaching & Mentoring" category
    /** Keyed by position id. */
    positions: Record<string, string>;
    /** Keyed by entry id. */
    content: Record<
      string,
      {
        context?: string;
        responsibilities?: string[];
        details?: string[]; // e.g. teaching courses
        detailsLabel?: string;
      }
    >;
  };

  skills: {
    title: string;
    /** Keyed by category id. */
    categories: Record<string, string>;
  };

  speaking: {
    title: string;
    roleLabel: string;
    speakerRole: string;
    eventLabel: string;
  };

  contact: {
    title: string;
    lede: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    telegramLabel: string;
    cvLabel: string; // CV download channel label
    cvValue: string; // short description of the CV file, e.g. "PDF"
  };

  footer: {
    builtWith: (year: number) => string;
    backToTop: string;
  };

  common: {
    skipToContent: string;
  };
}