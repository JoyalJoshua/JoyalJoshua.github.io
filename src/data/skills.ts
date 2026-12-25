export interface SkillRing {
  id: string;
  ringNumber: number;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  glow: string;
  technologies: string[];
  /** Ring geometry in SVG viewBox (0 0 640 520) */
  cx: number;
  cy: number;
  radius: number;
  labelOffsetX: number;
  labelOffsetY: number;
}

export const skillRings: SkillRing[] = [
  {
    id: 'languages',
    ringNumber: 1,
    label: 'Programming Languages',
    shortLabel: 'Languages',
    description:
      'Core languages used to explore algorithms, scripting, backend logic, structured data, and interactive web applications.',
    accent: '#FF7A00',
    glow: 'rgba(255, 122, 0, 0.35)',
    technologies: ['Python', 'C', 'JavaScript', 'SQL'],
    cx: 210,
    cy: 192,
    radius: 102,
    labelOffsetX: -20,
    labelOffsetY: -22,
  },
  {
    id: 'frontend',
    ringNumber: 2,
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    description:
      'Interface tools and styling systems for building responsive, clean, and interactive web experiences.',
    accent: '#FF2A12',
    glow: 'rgba(255, 42, 18, 0.35)',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'Tailwind CSS'],
    cx: 430,
    cy: 192,
    radius: 102,
    labelOffsetX: 20,
    labelOffsetY: -22,
  },
  {
    id: 'backend',
    ringNumber: 3,
    label: 'Backend Development',
    shortLabel: 'Backend',
    description:
      'Server-side frameworks and runtimes explored for APIs, authentication, data handling, and web platforms.',
    accent: '#FFB300',
    glow: 'rgba(255, 179, 0, 0.34)',
    technologies: ['Python', 'Django', 'FastAPI', 'Node.js'],
    cx: 158,
    cy: 344,
    radius: 96,
    labelOffsetX: -16,
    labelOffsetY: 22,
  },
  {
    id: 'ai-ml',
    ringNumber: 4,
    label: 'AI and Machine Learning',
    shortLabel: 'AI & ML',
    description:
      'Libraries and computer vision workflows explored for image analysis, detection systems, and AI-assisted applications.',
    accent: '#FFB300',
    glow: 'rgba(255, 179, 0, 0.38)',
    technologies: ['Machine Learning', 'NumPy', 'Pandas', 'Scikit-learn', 'YOLO', 'TensorFlow'],
    cx: 320,
    cy: 266,
    radius: 108,
    labelOffsetX: 0,
    labelOffsetY: 4,
  },
  {
    id: 'tools-db',
    ringNumber: 5,
    label: 'Tools and Databases',
    shortLabel: 'Tools & DB',
    description:
      'Development workflow tools, version control, relational databases, and deployment platforms used across projects.',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.34)',
    technologies: ['Git', 'GitHub', 'VS Code', 'MySQL', 'SQLite', 'PostgreSQL', 'Vercel'],
    cx: 482,
    cy: 344,
    radius: 96,
    labelOffsetX: 16,
    labelOffsetY: 22,
  },
];
