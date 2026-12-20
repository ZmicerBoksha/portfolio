import type { Translations } from '../types';

export const en: Translations = {
  person: {
    name: 'Dmitry Boksha',
  },

  meta: {
    htmlLang: 'en',
    title: 'Dmitry Boksha — Senior Frontend Engineer',
    description:
      'Dmitry Boksha is a senior frontend engineer with 11+ years of commercial experience building complex, data-intensive web applications with React and TypeScript.',
    ogTitle: 'Dmitry Boksha — Senior Frontend Engineer',
    ogDescription:
      'Senior frontend engineer with 11+ years of experience in React, TypeScript and frontend architecture. Complex products, data-intensive interfaces.',
  },

  nav: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    skills: 'Skills',
    speaking: 'Speaking',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
  },

  hero: {
    titleLine1: 'Complex Web Applications.',
    titleAccent: 'Thoughtful Architecture.',
    bylineRole: 'Senior Frontend Engineer',
    intro:
      'I have over 11 years of commercial frontend development experience. I design frontend architectures and build complex web applications with React and TypeScript, from individual UI components to complete product solutions.',
    ctaPrimary: 'View Projects',
    ctaSecondary: 'Contact Me',
    cvButton: 'Download CV',
    coreStack: 'CORE STACK',
    alsoWorkingWith: 'Also working with',
    yearsLabel: 'Years of commercial experience',
    stackStatValue: 'React · TS',
    stackStatLabel: 'Primary stack, daily in production',
    domainStatValue: 'Enterprise',
    domainStatLabel: 'Financial products · Web3 · Marketplaces',
    socialsLabel: 'Profiles and contact',
  },

  about: {
    title: 'About',
    paragraphs: [
      'I am a frontend engineer with 11+ years of commercial experience, working primarily with React, TypeScript and JavaScript. My focus is enterprise applications and data-heavy products — fintech tools, Web3 platforms, marketplaces — where interfaces carry real complexity: large state trees, heavy data flows, and users who depend on the tool every day.',
      'I contribute throughout the frontend development lifecycle — from architectural design and technical decisions to implementation, REST API integration, code reviews, planning and estimation. I remain a hands-on engineer — comfortable going deep into a single component and equally comfortable defining how modules communicate across a platform.',
      'Beyond delivery, I invest in the people side of engineering: mentoring colleagues, reviewing code with an eye for long-term cost rather than short-term speed, and teaching frontend development at IT-Academy. I adapt quickly to unfamiliar domains and codebases, and work well both independently and as part of a cross-functional team.',
    ],
  },

  projects: {
    featuredTitle: 'Featured Projects',
    otherTitle: 'Earlier projects',
    technologiesLabel: (projectName) => `Technologies used in ${projectName}`,
    responsibilitiesLabel: 'Role & contribution',
    content: {
      aetsoft: {
        description:
          'A portfolio of Web3 and fintech products built at Aetsoft: an NFT marketplace, an NFT launchpad, loyalty systems and financial applications — combining complex financial scenarios with blockchain service integrations.',
        role: 'Senior Software Developer — took products from concept to first production build; responsible for frontend architecture, refactoring and integration with REST and Blockchain APIs.',
        responsibilities: [
          'Development of complex components and features for production systems',
          'Integration with REST and Blockchain APIs',
          'Frontend architecture decisions and legacy code refactoring',
          'Service code optimization, merging and separation',
          'Pull request reviews and estimation discussions',
        ],
      },
      'relivent-ticket-trade': {
        description:
          'A ticket trade platform at Relivent.eu — a marketplace where tickets change hands between users.',
        role: 'Frontend Team Lead with technical ownership of the frontend.',
      },
      'exadel-fitness-platform': {
        description:
          'An enterprise platform for managing the financial activities of fitness clubs, built as a large React application with a microfrontend architecture.',
        role: 'Senior → Lead Software Developer — frontend architecture including microfrontends, legacy refactoring, team coordination and mentoring.',
        responsibilities: [
          'Frontend architecture and design, including microfrontends',
          'Legacy code refactoring and optimization',
          'Team coordination and defining design approaches across the application',
          'Mentoring developers and reviewing pull requests',
          'Webpack configuration, build processes and deployment pipelines',
        ],
      },
      snapwire: {
        description:
          'An international photography marketplace connecting photographers with brands, publishers, small businesses and creative professionals looking for specific images.',
        responsibilities: [
          'Legacy code support and new functionality development',
          'Node.js FTP emulation service',
          'Work with cloud infrastructure and storage',
        ],
      },
      'consensus-video-solution': {
        description:
          'A PowerPoint-like slide editor with server-side video rendering powered by a Node.js backend.',
        responsibilities: [
          'Technology research and proof of concept',
          'Architecture design',
          'Development of a working prototype',
        ],
      },
      'storyboard-web': {
        description:
          'A social application for sharing adventures, travels and photos. The web application complemented an existing mobile application.',
        responsibilities: [
          'Recreated mobile application functionality in the web application',
          'Integrated with the existing backend API',
          'Developed a single-page application',
        ],
      },
      'drew-altizer-photography': {
        description:
          'Website and photo management interface for Drew Altizer Photography, a full-service photography agency in San Francisco.',
        responsibilities: [
          'Developed a complex single-page interface for tagging and managing thousands of photos',
          'Implemented real-time synchronization between clients',
          'Developed the user-facing interface using JavaScript and CSS',
        ],
      },
      consensus: {
        description: 'Personalized video demonstrations platform for B2B sales.',
        responsibilities: [
          'Legacy code support and new functionality development',
          'Chrome extension improvements',
          'Video demo creation and playback',
          'Analytics functionality',
        ],
      },
      'kogda-by': {
        description: 'Public transportation schedule service.',
      },
      'multisfalcon-player': {
        description: 'Audio mixer with MIDI mapping and Chromecast support.',
        responsibilities: ['Core improvements and maintenance', 'Development of new audio features'],
      },
      redaxtor: {
        description:
          'A JavaScript library for editing CMS content directly on web pages using inline editing.',
        responsibilities: [
          'Technology research and proof of concept',
          'Architecture design',
          'Development of a working prototype',
        ],
      },
      'writers-universe-ereader': {
        description:
          'Educational portal for teachers and students. Teachers could create interactive lessons and track student progress; the platform also included interactive books.',
        responsibilities: [
          'Development of interactive lesson elements',
          'Chat development based on Firebase',
        ],
      },
    },
  },

  experience: {
    title: 'Experience',
    showMore: 'Show all responsibilities',
    showLess: 'Show less',
    promotedTo: 'Promoted to',
    teachingTitle: 'Teaching & Mentoring',
    positions: {
      'relivent-lead': 'Frontend Team Lead',
      'aetsoft-senior': 'Senior Software Developer',
      'it-academy-trainer': 'Frontend Trainer',
      'exadel-lead': 'Lead Software Developer',
      'exadel-senior': 'Senior Software Developer',
      'spiralscout-engineer': 'Frontend Engineer',
      'freelance-engineer': 'Frontend Engineer',
    },
    content: {
      relivent: {
        context:
          'Ticket Trade Platform — a marketplace for buying and selling tickets. Frontend technical leadership with ownership of the frontend area.',
      },
      aetsoft: {
        context:
          'Complex products across Web3 and fintech: NFT marketplace, NFT launchpad, loyalty systems and financial applications. Development and evolution of production systems with complex financial scenarios and REST / Blockchain API integrations.',
        responsibilities: [
          'Development of complex components and features',
          'Integration with REST and Blockchain APIs',
          'Frontend architecture decisions and code refactoring',
          'Pull request reviews',
          'Estimation and grooming discussions, ballpark estimations',
          'Coding, debugging and bug fixing',
        ],
      },
      exadel: {
        context:
          'A platform for managing the financial activities of fitness clubs. Grew from Senior Software Developer to Lead Software Developer, with increasing ownership of architecture and team coordination.',
        responsibilities: [
          'Frontend architecture and design, including microfrontends',
          'Legacy code refactoring and optimization',
          'Participation in discussions about overall application architecture, including new service architecture, behaviors and patterns',
          'Team coordination and mentoring; defining design approaches across the application',
          'Gathering, analyzing and clarifying requirements; estimation, grooming and planning',
          'Development of complex components and features; pull request reviews',
          'Development and maintenance of Webpack configuration; improving build processes',
          'Working with Jenkins deployment pipelines and troubleshooting failed builds',
          'Service code optimization, merging and separation',
          'Monitoring technical solution quality; managing dependencies at the submodule level',
        ],
      },
      spiralscout: {
        context:
          'Built and maintained frontend applications for a portfolio of products: photography marketplaces, B2B sales tooling, video rendering prototypes and educational platforms. Worked across the stack where needed — Node.js services, cloud storage, browser extensions.',
      },
      freelance: {
        context:
          'Delivered client projects end to end, including a social web application built with React and MobX that complemented an existing mobile product, and a public transportation schedule service.',
      },
      'it-academy': {
        context:
          'Taught frontend development alongside commercial engineering work — courses, hands-on mentoring and support for students learning the craft.',
        detailsLabel: 'Courses taught',
        details: ['HTML/CSS and JavaScript fundamentals — 2 groups', 'JavaScript — 6 groups'],
        responsibilities: [
          'Teaching HTML/CSS, JavaScript fundamentals and frontend development',
          'Explaining fundamental and advanced JavaScript concepts',
          'Helping students understand practical frontend development',
          'Supporting and mentoring students during their learning process',
        ],
      },
    },
  },

  skills: {
    title: 'Skills',
    categories: {
      frontend: 'Frontend Development',
      'state-data': 'State Management & Data',
      architecture: 'Architecture & Engineering',
      'ui-design-systems': 'UI & Design Systems',
      'testing-quality': 'Testing & Quality',
      'additional-tech': 'Additional Technologies',
      'engineering-practices': 'Engineering Practices',
    },
  },

  speaking: {
    title: 'Speaking & Events',
    roleLabel: 'Role',
    speakerRole: 'Speaker',
    eventLabel: 'Event',
  },

  contact: {
    title: 'Contact',
    lede: 'Have a complex frontend problem that needs the right architecture? I would like to hear about it.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    telegramLabel: 'Telegram',
    cvLabel: 'CV',
    cvValue: 'PDF · English',
  },

  footer: {
    builtWith: (year) => `© ${year} Dmitry Boksha. Built with React & Vite.`,
    backToTop: 'Back to top ↑',
  },

  common: {
    skipToContent: 'Skip to content',
  },
};