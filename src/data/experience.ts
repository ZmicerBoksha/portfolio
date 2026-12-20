/**
 * Experience entries. Localizable text (roles, contexts, responsibilities)
 * lives in src/i18n — here we keep only language-neutral facts: ids, company
 * names, periods and ordering.
 */

export interface Position {
  id: string;
  /** Start date for sorting / display when this position stands alone. */
  period: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  /** Overall employment period shown as the entry headline. */
  range: string;
  /** Positions held at this company, oldest first. More than one renders a progression. */
  positions: Position[];
}

/** Commercial engagements, most recent first. */
export const experience: ExperienceEntry[] = [
  {
    id: 'aetsoft',
    company: 'Aetsoft',
    range: 'Aug 2022 – May 2026',
    positions: [{ id: 'aetsoft-senior', period: 'Aug 2022 – May 2026' }],
  },
  {
    id: 'relivent',
    company: 'Relivent.eu',
    // NOTE: dates provided as "December 2023 – May 2026" — confirmed by the profile owner.
    range: 'Dec 2023 – May 2026',
    positions: [{ id: 'relivent-lead', period: 'Dec 2023 – May 2026' }],
  },
  {
    id: 'exadel',
    company: 'Exadel',
    range: 'Mar 2018 – Aug 2022',
    // One employment entry, two positions — progression rendered as a promotion.
    positions: [
      { id: 'exadel-senior', period: 'Mar 2018 – Mar 2019' },
      { id: 'exadel-lead', period: 'Mar 2019 – Aug 2022' },
    ],
  },
  {
    id: 'spiralscout',
    company: 'SpiralScout',
    range: '2015 – 2018',
    positions: [{ id: 'spiralscout-engineer', period: '2015 – 2018' }],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    range: '2016 – 2017',
    positions: [{ id: 'freelance-engineer', period: '2016 – 2017' }],
  },
];

/**
 * Teaching & mentoring is kept separate from commercial experience —
 * it runs alongside engineering work rather than being an employment entry.
 */
export const teaching: ExperienceEntry[] = [
  {
    id: 'it-academy',
    company: 'IT-Academy',
    range: 'May 2020 – 2024',
    positions: [{ id: 'it-academy-trainer', period: 'May 2020 – 2024' }],
  },
];

export interface SpeakingEntry {
  id: string;
  event: string;
  location: string;
  date: string; // ISO for sorting, displayed localized via i18n formatting
  talk: string;
}

export const speaking: SpeakingEntry[] = [
  {
    id: 'open-it-brest-2021',
    event: 'Open IT',
    location: 'Brest',
    date: '2021-10-23',
    talk: 'Technologies Battle — JavaScript vs Java',
  },
];