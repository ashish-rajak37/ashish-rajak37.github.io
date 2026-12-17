export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Ashish Rajak',
  displayName: 'Ashish Rajak',
  firstName: 'ASHISH',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN ASHISH RAJAK ORIGINAL',
  role: 'Full-Stack Developer',
  tagline: ['Full-Stack Developer', 'React', 'Responsive Web'],
  intro:
    'Full-stack developer creating modern, responsive web experiences with React and JavaScript, focused on clean interfaces, smooth interactions and practical solutions.',
  location: 'India',
  email: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/ashish-rajak37/',
    github: 'https://github.com/ashish-rajak37',
  },
  heroMeta: ['Full-Stack Developer', 'React & JavaScript', 'Responsive Web', 'Open to Collaboration'],
  portrait: {
    src: '/assets/ashish-aesthetic.png',
    srcSet: '/assets/ashish-aesthetic.png',
    alt: 'Ashish Rajak',
  },
  interests: ['Responsive Interfaces', 'Modern Web Experiences', 'Clean Code'],
};

export const education = [
  {
    school: 'Education details available on request',
    place: 'India',
    degree: 'Bachelor of Technology',
    period: 'Degree completed',
    score: 'Focus: Software Development',
  },
];

export const experience = [
  {
    company: 'Independent Developer',
    role: 'Full-Stack Developer',
    place: 'Remote',
    period: 'Present',
    points: [
      'Build modern, responsive web applications with an emphasis on intuitive interfaces and smooth user experiences.',
      'Develop and publish practical projects on GitHub, including the Online Food Store web experience.',
      'Use React, JavaScript, HTML and CSS to turn ideas into polished, accessible and easy-to-navigate products.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'online-food-store',
    title: 'Online Food Store',
    year: '2026',
    genre: 'React • Responsive Web',
    logline: 'A modern and responsive food store experience where users can explore food items, view menus and enjoy a simple shopping journey.',
    stack: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive Design'],
    build: [
      'Designed and built a modern food store website with clear navigation, food discovery and menu-focused browsing.',
      'Created a responsive user experience that keeps the interface usable across phone, tablet and desktop layouts.',
      'Published the project publicly on GitHub and delivered a live preview of the finished experience.',
    ],
    features: [
      'Responsive food and menu browsing',
      'Clear product discovery experience',
      'Simple and accessible navigation',
      'Mobile-friendly layout',
      'Live deployed preview',
    ],
    metrics: [
      { value: '1', label: 'published original' },
      { value: '3', label: 'responsive breakpoints' },
      { value: '100%', label: 'mobile-aware design' },
      { value: 'Open', label: 'source on GitHub' },
      { value: 'Live', label: 'deployed preview' },
    ],
    github: 'https://github.com/ashish-rajak37/online-food-store',
    live: 'https://momo-stop--8196sfdn.preview.emergentagent.com/?utm_source=share',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'first-original',
    title: 'First Original',
    org: 'GitHub',
    detail: 'Published the Online Food Store project as open, publicly accessible work.',
    laurel: 'Published',
    link: 'https://github.com/ashish-rajak37/online-food-store',
  },
];

export type Certification = { issuer: string; name: string; link: string; image: string; date: string; detail: string };

export const certifications: Certification[] = [
  {
    issuer: 'IEEE / EBSCO',
    name: 'IEEE Xplore Training',
    link: '/assets/certificates/IEEE-Xplore-2026.jpg',
    image: '/assets/certificates/IEEE-Xplore-2026.jpg',
    date: 'September 30, 2026',
    detail: 'Certificate of Participation for IEEE Xplore training.',
  },
  {
    issuer: 'Google',
    name: 'Google AI Educator Series',
    link: '/assets/certificates/Google-AI-Educator-Series-2026.jpg',
    image: '/assets/certificates/Google-AI-Educator-Series-2026.jpg',
    date: 'September 23, 2026',
    detail: 'Awarded for successfully completing five hours of the Google AI Educator Series for India.',
  },
  {
    issuer: 'SIRT / Cybrom',
    name: 'ARGHYA CTF 2026',
    link: '/assets/certificates/ARGHYA-CTF-2026.png',
    image: '/assets/certificates/ARGHYA-CTF-2026.png',
    date: 'November 27, 2026',
    detail: 'Certificate of Appreciation for participating in the ARGHYA Capture The Flag competition.',
  },
  {
    issuer: 'Intel Technology India / Skill India Digital Hub',
    name: 'Intel AI Training Program',
    link: '/assets/certificates/intel-skill-india.jpg',
    image: '/assets/certificates/intel-skill-india.jpg',
    date: 'December 2026',
    detail: 'Certificate of completion for Intel AI training program via Skill India Digital Hub.',
  },
  {
    issuer: 'Coursera',
    name: 'Introduction to Image Generation',
    link: '/assets/certificates/11508501_Introduction_to_Image_Generation_11168031.pdf',
    image: '/assets/certificates/11508501_Introduction_to_Image_Generation_11168031.pdf',
    date: 'December 2026',
    detail: 'Certificate of completion for Introduction to Image Generation course.',
  },
  {
    issuer: 'Coursera',
    name: 'Introduction to Artificial Intelligence',
    link: '/assets/certificates/11508501_Introduction_to_Artificial_Intelligence_11168167.pdf',
    image: '/assets/certificates/11508501_Introduction_to_Artificial_Intelligence_11168167.pdf',
    date: 'December 2026',
    detail: 'Certificate of completion for Introduction to Artificial Intelligence course.',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces that feel effortless',
    skills: [
      { name: 'React', mono: 'Re', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Responsive by default',
    skills: [
      { name: 'Responsive Design', mono: 'Rd' },
      { name: 'UI Design', mono: 'Ui' },
      { name: 'Accessibility', mono: 'Ax' },
      { name: 'Mobile First', mono: 'Mf' },
    ],
  },
  {
    id: 'tooling',
    title: 'Tooling',
    subtitle: 'Build, version and ship',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'npm', mono: 'Nm' },
      { name: 'Vite', mono: 'Vt' },
      { name: 'TypeScript', mono: 'Ts' },
    ],
  },
  {
    id: 'quality',
    title: 'Quality',
    subtitle: 'Fast, clear and maintainable',
    skills: [
      { name: 'Clean Code', mono: 'Cc' },
      { name: 'Performance', mono: 'Pf' },
      { name: 'Debugging', mono: 'Db' },
      { name: 'Web APIs', mono: 'Wa' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  React: ['Online Food Store', 'This portfolio'],
  JavaScript: ['Online Food Store', 'This portfolio'],
  HTML: ['Online Food Store', 'This portfolio'],
  CSS: ['Online Food Store', 'This portfolio'],
  'Responsive Design': ['Online Food Store'],
  'Mobile First': ['Online Food Store'],
  Git: ['GitHub project workflow'],
  GitHub: ['Online Food Store'],
  npm: ['This portfolio'],
  Vite: ['This portfolio'],
  TypeScript: ['This portfolio'],
  'Clean Code': ['This portfolio'],
  Performance: ['This portfolio'],
  Accessibility: ['This portfolio'],
  'Web APIs': ['Online Food Store'],
  'UI Design': ['Online Food Store'],
  Debugging: ['Online Food Store'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'Chapter 01',
    synopsis: 'The fundamentals behind every interface: web technology, design principles and the habits of a developer.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Learning the Web',
        description: 'Built a foundation in HTML, CSS and JavaScript with a focus on accessible, responsive interfaces.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        runtime: 'Foundation',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Thinking in Components',
        description: 'Started building product interfaces with React and reusable, maintainable component structures.',
        tags: ['React', 'Components', 'UI'],
        runtime: 'Development',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'First Production',
    period: '2026',
    synopsis: 'A real product released publicly: the Online Food Store web experience.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Online Food Store',
        description: 'Built a modern, responsive food store website where visitors can explore items, browse menus and enjoy a simple shopping journey.',
        tags: ['React', 'Responsive', 'E-commerce'],
        runtime: 'Published in 2026',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'Open to the World',
        description: 'Published the project and its live preview on GitHub for anyone to explore.',
        tags: ['GitHub', 'Live Preview'],
        runtime: 'Public release',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next chapter: stronger foundations, richer features and more ambitious products.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Next Build',
        description: 'Continuing to improve full-stack skills and turn new ideas into polished web experiences.',
        tags: ['Full-Stack', 'Growth', 'Ideas'],
        runtime: 'In production',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Role', title: 'Full-Stack Developer', detail: 'Building complete web experiences', palette: amber },
  { label: 'Primary framework', title: 'React', detail: 'Component-driven interfaces', palette: crimson },
  { label: 'First original', title: 'Online Food Store', detail: 'Published in 2026', palette: ocean },
  { label: 'Design focus', title: 'Responsive Web', detail: 'Designed for every screen', palette: violet },
  { label: 'Core language', title: 'JavaScript', detail: 'The language behind the interface', palette: jade },
  { label: 'Web platform', title: 'HTML & CSS', detail: 'Semantic, responsive foundations', palette: amber },
  { label: 'Codebase', title: 'Git / GitHub', detail: 'Versioned and publicly shared', palette: ocean },
  { label: 'Availability', title: 'Open to Collaboration', detail: 'Ready for the next opportunity', palette: violet },
  { label: 'Portfolio', title: 'ASHISH — The Series', detail: 'This cinematic portfolio', palette: crimson },
  { label: 'Next episode', title: 'To Be Continued', detail: 'New ideas are in development', palette: jade },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introduction',
    title: 'Meet Ashish.',
    lines: ['Full-Stack Developer', 'React · JavaScript · Responsive Web'],
    chips: ['Full-Stack', 'React', 'Responsive'],
  },
  {
    kicker: 'Approach',
    title: 'Build for people.',
    lines: ['Clean interfaces, smooth interactions and practical solutions', 'Mobile-friendly design with accessible navigation'],
  },
  {
    kicker: 'Project',
    title: 'One Original',
    lines: ['Online Food Store', 'A modern, responsive food browsing and shopping experience'],
    chips: ['React', 'Responsive', 'Published'],
  },
  {
    kicker: 'Connect',
    title: 'Keep in touch.',
    lines: ['Find the code on GitHub', 'Follow the journey on LinkedIn'],
  },
];

export type ProfileId = 'ashish' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'ashish',
    name: 'Ashish',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Profile, skills & work first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Profile & focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Original${projects.length === 1 ? '' : 's'} • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'A quick tour of the portfolio', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Profile • Skills • Projects', palette: violet },
};
