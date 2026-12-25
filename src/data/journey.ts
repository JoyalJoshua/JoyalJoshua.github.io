export interface JourneyItem {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: string;
}

export interface ExplorationTopic {
  id: string;
  title: string;
  caption: string;
  focusArea: string;
  accent: string;
}

export const educationEntries: JourneyItem[] = [
  {
    id: 'be-cse',
    phase: 'Expected 2029',
    title: 'Bachelor of Engineering — Computer Science and Engineering',
    subtitle: 'Undergraduate Degree · Chennai, Tamil Nadu, India',
    description:
      'Developing a strong foundation in programming, computer science fundamentals, software development, cloud computing, and artificial intelligence.',
    tags: ['Programming', 'CS Fundamentals', 'Software Dev', 'Cloud Computing', 'AI'],
    accent: '#FF7A00',
  },
];

export const learningTimeline: JourneyItem[] = [
  {
    id: 'foundations',
    phase: 'Phase 01',
    title: 'Core Programming & Web Foundations',
    subtitle: 'Building technical fluency',
    description:
      'Practicing Python, C, JavaScript, SQL, HTML, and CSS while building utility projects like the Student Management System and Online PDF Maker.',
    tags: ['Python', 'C', 'JavaScript', 'SQL', 'HTML/CSS'],
    accent: '#FF2A12',
  },
  {
    id: 'fullstack',
    phase: 'Phase 02',
    title: 'Full-Stack Web Applications',
    subtitle: 'Frontend to backend architecture',
    description:
      'Exploring React, Tailwind CSS, Django, FastAPI, Node.js, and relational databases through full-stack projects including Vistagram and Persona AI.',
    tags: ['React', 'Django', 'FastAPI', 'PostgreSQL', 'SQLite'],
    accent: '#FFB300',
  },
  {
    id: 'ai-cv',
    phase: 'Phase 03',
    title: 'AI, Machine Learning & Computer Vision',
    subtitle: 'Applied intelligent systems',
    description:
      'Experimenting with NumPy, Pandas, Scikit-learn, TensorFlow, OpenCV, and YOLO through projects such as AI Security System, AI Plant Disease Detection, and VisBench AI.',
    tags: ['Machine Learning', 'OpenCV', 'YOLO', 'TensorFlow'],
    accent: '#FFB300',
  },
  {
    id: 'cloud-aws',
    phase: 'Phase 04',
    title: 'Cloud Learning & Workshops',
    subtitle: 'Expanding engineering perspective',
    description:
      'Participating in AWS Academy learning and workshops while continuing to build, deploy, and refine practical software projects.',
    tags: ['AWS Academy', 'Cloud Basics', 'Git & GitHub', 'Vercel'],
    accent: '#38BDF8',
  },
];

export const exploringTopics: ExplorationTopic[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    caption: 'Designing practical AI-assisted interfaces and problem-solving workflows.',
    focusArea: 'Reasoning & Interfaces',
    accent: '#FF7A00',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    caption: 'Experimenting with data pipelines, model training, and image analysis.',
    focusArea: 'Models & Data',
    accent: '#FFB300',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    caption: 'Connecting modern React frontends with Python and Node.js backend APIs.',
    focusArea: 'End-to-End Systems',
    accent: '#FF2A12',
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    caption: 'Building detection and zone-monitoring experiments using OpenCV and YOLO.',
    focusArea: 'Visual Perception',
    accent: '#FFB300',
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    caption: 'Learning cloud architecture fundamentals through AWS Academy and deployment tools.',
    focusArea: 'Infrastructure & Deploy',
    accent: '#38BDF8',
  },
  {
    id: 'automation',
    title: 'Automation',
    caption: 'Reducing repetitive tasks with clean scripts, workflows, and smart tooling.',
    focusArea: 'Workflow Engineering',
    accent: '#34D399',
  },
  {
    id: 'creative-web',
    title: 'Creative Web Development',
    caption: 'Blending WebGL shaders, refined typography, glassmorphism, and motion design.',
    focusArea: 'Interactive Craft',
    accent: '#C084FC',
  },
];
