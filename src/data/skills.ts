export interface SkillCategory {
  id: string;
  /** Core stack — rendered with visual priority (accent chips). */
  primary?: boolean;
}

/**
 * Seven skill groups. Order = display order; the first two carry the core
 * stack and are highlighted visually. No proficiency ratings anywhere.
 */
export const skillCategories: SkillCategory[] = [
  { id: 'frontend', primary: true },
  { id: 'state-data', primary: true },
  { id: 'architecture' },
  { id: 'ui-design-systems' },
  { id: 'testing-quality' },
  { id: 'additional-tech' },
  { id: 'engineering-practices' },
];

/** Language-neutral skill names — displayed as-is in both languages. */
export const skillsByCategory: Record<string, string[]> = {
  frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML5', 'CSS3'],
  'state-data': ['Redux', 'MobX', 'React Context', 'REST API', 'Complex state & data management'],
  architecture: [
    'Frontend Architecture',
    'Microfrontends',
    'Component Architecture',
    'Legacy Code Refactoring',
    'Performance Optimization',
    'Webpack',
    'Vite',
  ],
  'ui-design-systems': ['Material UI', 'Ant Design', 'Responsive Design', 'Component Libraries', 'Design Systems'],
  'testing-quality': ['Jest', 'React Testing Library', 'Code Review', 'Debugging', 'Technical Documentation'],
  'additional-tech': ['Node.js', 'Koa', 'PHP', 'Web3 / Blockchain Integration', 'Web Audio API'],
  'engineering-practices': [
    'Technical Leadership',
    'Mentoring',
    'Estimation & Planning',
    'Requirements Analysis',
    'Cross-functional Collaboration',
  ],
};