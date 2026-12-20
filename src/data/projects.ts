/**
 * Language-neutral project facts. Descriptions and responsibilities are
 * localized in src/i18n/translations (keyed by project id).
 *
 * Ordering: featured projects first (newest / most substantial experience),
 * then the archive of earlier work, newest first.
 */
export interface Project {
  id: string;
  title: string;
  company: string;
  dates: string;
  /** Sort key, newest first — used for ordering. */
  startYear: number;
  technologies: string[];
  featured: boolean;
  /** Abstract cover variant rendered as a conceptual illustration (not a screenshot). */
  cover: 'grid' | 'waveform' | 'frames' | 'aperture';
}

export const projects: Project[] = [
  // ── Featured: the three most recent, substantial engagements ──────────────
  {
    id: 'aetsoft',
    title: 'Web3 & Fintech Products',
    company: 'Aetsoft',
    dates: 'Aug 2022 – May 2026',
    startYear: 2022,
    technologies: ['React', 'Next.js', 'TypeScript'],
    featured: true,
    cover: 'grid',
  },
  {
    id: 'relivent-ticket-trade',
    title: 'Ticket Trade Platform',
    company: 'Relivent.eu',
    // NOTE: dates provided as "December 2023 – May 2026" — confirmed by the profile owner.
    dates: 'Dec 2023 – May 2026',
    startYear: 2023,
    // Tech stack was not specified in the source material — left empty on purpose.
    technologies: [],
    featured: true,
    cover: 'frames',
  },
  {
    id: 'exadel-fitness-platform',
    title: 'Fitness Club Finance Platform',
    company: 'Exadel',
    dates: 'Mar 2018 – Aug 2022',
    startYear: 2018,
    technologies: ['React', 'Redux', 'TypeScript'],
    featured: true,
    cover: 'waveform',
  },

  // ── Archive: earlier work, newest first ───────────────────────────────────
  {
    id: 'kogda-by',
    title: 'Kogda.by',
    company: 'Freelance',
    dates: 'Sep 2017 – Nov 2017',
    startYear: 2017,
    technologies: ['Laravel', 'Linux', 'JavaScript'],
    featured: false,
    cover: 'grid',
  },
  {
    id: 'consensus',
    title: 'Consensus',
    company: 'SpiralScout',
    dates: 'Jun 2017 – Mar 2018',
    startYear: 2017,
    technologies: ['PHP', 'React', 'Redux'],
    featured: false,
    cover: 'grid',
  },
  {
    id: 'storyboard-web',
    title: 'Storyboard Web',
    company: 'Freelance',
    dates: 'Dec 2016 – Dec 2017',
    startYear: 2016,
    technologies: ['JavaScript', 'React', 'MobX', 'Webpack'],
    featured: false,
    cover: 'grid',
  },
  {
    id: 'snapwire',
    title: 'Snapwire',
    company: 'SpiralScout',
    dates: 'Dec 2016 – Jun 2017',
    startYear: 2016,
    technologies: ['Laravel', 'Vue.js', 'Node.js', 'Amazon S3', 'AWS Lambda', 'MongoDB', 'SQL', 'Linux'],
    featured: false,
    cover: 'aperture',
  },
  {
    id: 'consensus-video-solution',
    title: 'Consensus Video Solution',
    company: 'SpiralScout',
    dates: 'Aug 2016 – Nov 2016',
    startYear: 2016,
    technologies: ['Node.js', 'Express', 'React', 'MobX', 'Webpack', 'CreateJS', 'Canvas', 'FFmpeg'],
    featured: false,
    cover: 'frames',
  },
  {
    id: 'multisfalcon-player',
    title: 'Multisfalcon Player',
    company: 'SpiralScout',
    dates: 'From May 2016',
    startYear: 2016,
    technologies: ['JavaScript', 'Web Audio API'],
    featured: false,
    cover: 'waveform',
  },
  {
    id: 'redaxtor',
    title: 'Redaxtor',
    company: 'SpiralScout',
    dates: 'Mar 2016 – May 2016',
    startYear: 2016,
    technologies: ['React', 'Redux', 'Webpack'],
    featured: false,
    cover: 'frames',
  },
  {
    id: 'writers-universe-ereader',
    title: 'Writers Universe — eReader',
    company: 'SpiralScout',
    dates: 'Nov 2015 – Mar 2016',
    startYear: 2015,
    technologies: ['Backbone', 'Marionette', 'Firebase'],
    featured: false,
    cover: 'grid',
  },
  {
    id: 'drew-altizer-photography',
    title: 'Drew Altizer Photography',
    company: 'SpiralScout',
    dates: 'Mar 2015 – Nov 2015',
    startYear: 2015,
    technologies: ['Ractive.js', 'Gulp', 'Canvas', 'Firebase', 'JavaScript', 'CSS'],
    featured: false,
    cover: 'waveform',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);