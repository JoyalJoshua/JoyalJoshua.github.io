export type ProjectCategory = 'All' | 'AI & ML' | 'Full-Stack' | 'Web Tools' | 'Software';

export type ProjectVisualTheme =
  'persona' | 'security' | 'vistagram' | 'visbench' | 'plant' | 'pdf' | 'student';

export interface ProjectItem {
  id: string;
  title: string;
  shortTag: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  /** Only add verified repository URLs here. */
  githubUrl?: string;
  /** Optional real screenshot path placed in public/images/ */
  image?: string;
  visualTheme: ProjectVisualTheme;
  statusLabel?: string;
  accent: string;
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Web Tools',
  'Software',
];

export const projects: ProjectItem[] = [
  {
    id: 'persona-ai',
    title: 'Persona AI',
    shortTag: 'AI Research Platform',
    category: 'AI & ML',
    description:
      'An AI-powered person research platform designed to help users explore and organize information through an AI-assisted interface.',
    longDescription:
      'Persona AI brings together a React frontend, a Python FastAPI backend, PostgreSQL storage, and AI API integration into a focused interface for exploring and organizing person-related research.',
    highlights: [
      'AI-assisted research exploration interface built with React.',
      'Backend powered by Python and FastAPI.',
      'Structured persistence backed by PostgreSQL.',
      'Publicly hosted live web deployment.',
    ],
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'AI API'],
    liveUrl: 'https://persona-ai-nz88.onrender.com',
    visualTheme: 'persona',
    statusLabel: 'Live',
    accent: '#FF7A00',
    featured: true,
  },
  {
    id: 'ai-security-system',
    title: 'AI Security System',
    shortTag: 'Computer Vision',
    category: 'AI & ML',
    description:
      'An AI-based security monitoring project using computer vision for person detection and security-zone monitoring.',
    longDescription:
      'Built to explore real-time computer vision workflows with Python, OpenCV, and YOLO models to detect people and monitor defined security zones.',
    highlights: [
      'Uses OpenCV and YOLO for visual detection workflows.',
      'Focused on person detection across monitored zones.',
      'Explores applied computer vision in Python.',
    ],
    technologies: ['Python', 'OpenCV', 'YOLO', 'Computer Vision'],
    visualTheme: 'security',
    statusLabel: 'Project',
    accent: '#FFB300',
    featured: true,
  },
  {
    id: 'vistagram',
    title: 'Vistagram',
    shortTag: 'Social Web App',
    category: 'Full-Stack',
    description:
      'A Django-based social media application inspired by image-sharing platforms, with user profiles and social interaction features.',
    longDescription:
      'Vistagram explores full-stack web architecture using Django, SQLite for relational data, Cloudinary for media handling, and clean HTML/CSS templates for profiles and social interactions.',
    highlights: [
      'User profiles and social interaction workflows.',
      'Media handling integrated with Cloudinary.',
      'Relational data managed through Django ORM and SQLite.',
    ],
    technologies: ['Python', 'Django', 'SQLite', 'Cloudinary', 'HTML', 'CSS'],
    visualTheme: 'vistagram',
    statusLabel: 'Project',
    accent: '#FF2A12',
    featured: true,
  },
  {
    id: 'visbench-ai',
    title: 'VisBench AI',
    shortTag: 'AI Workflow Exploration',
    category: 'AI & ML',
    description:
      'An AI-focused project exploring coding task generation and visual task workflows.',
    longDescription:
      'An exploratory project built with React, TypeScript, and AI-assisted development tooling to investigate structured coding task generation and visual workflow interfaces.',
    highlights: [
      'Explores coding task generation concepts.',
      'Focuses on visual task workflow interaction.',
      'Built with React and TypeScript.',
    ],
    technologies: ['React', 'TypeScript', 'AI-assisted development tools'],
    visualTheme: 'visbench',
    statusLabel: 'Exploration',
    accent: '#FFB300',
  },
  {
    id: 'plant-disease-detection',
    title: 'AI Plant Disease Detection',
    shortTag: 'Image Analysis',
    category: 'AI & ML',
    description:
      'An AI and machine learning project focused on identifying plant diseases using image-based analysis.',
    longDescription:
      'An applied machine learning project investigating image-based analysis techniques to help identify plant diseases from visual input.',
    highlights: [
      'Focused on image-based disease identification.',
      'Applies foundational machine learning workflows.',
      'Designed around practical agricultural problem-solving.',
    ],
    technologies: ['Machine Learning', 'Image Analysis'],
    visualTheme: 'plant',
    statusLabel: 'Project',
    accent: '#34D399',
  },
  {
    id: 'online-pdf-maker',
    title: 'Online PDF Maker',
    shortTag: 'Web Utility',
    category: 'Web Tools',
    description:
      'An online utility project designed to provide PDF-related functionality through a web interface.',
    longDescription:
      'A lightweight browser-accessible utility hosted on GitHub Pages that brings PDF-related workflows into a straightforward web interface.',
    highlights: [
      'Simple web-based utility interface.',
      'Accessible directly in the browser.',
      'Publicly hosted live link available.',
    ],
    technologies: ['Web Interface', 'PDF Utility'],
    liveUrl: 'https://joyaljoshua.github.io/pdf-maker/index.html',
    visualTheme: 'pdf',
    statusLabel: 'Live',
    accent: '#38BDF8',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    shortTag: 'Information Utility',
    category: 'Software',
    description:
      'A software project focused on organizing and managing student-related information.',
    longDescription:
      'A structured software project created to streamline organizing, storing, and managing student-related records cleanly.',
    highlights: [
      'Focused on structured student record management.',
      'Practical software organization exercise.',
      'Clean information architecture.',
    ],
    technologies: ['Student Records', 'Data Organization'],
    visualTheme: 'student',
    statusLabel: 'Project',
    accent: '#818CF8',
  },
];
