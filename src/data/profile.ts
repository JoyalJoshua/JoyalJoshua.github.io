export interface ProfileConfig {
  name: string;
  initials: string;
  profileImage: string;
  role: string;
  identityLine: string;
  heroIntro: string;
  heroTagline: string;
  heroSummary: string;
  location: string;
  shortLocation: string;
  education: string;
  expectedGraduation: string;
  languages: string[];
  email: string;
  linkedinUrl: string;
  githubUsername: string;
  /**
   * Configure your verified GitHub profile URL here once confirmed
   * (for example: 'https://github.com/JoyalJoshua').
   * Intentionally left null by default so no unverified URL is exposed.
   */
  githubUrl: string | null;
  /**
   * Optional form endpoint URL (e.g. Formspree, Web3Forms, or a custom API route).
   * When null, the contact form validates inputs and opens a pre-filled mailto draft.
   */
  contactFormEndpoint: string | null;
  aboutParagraphs: string[];
  statusLabel: string;
}

export const profile: ProfileConfig = {
  name: 'Joyal Joshua',
  initials: 'JJ',
  profileImage: '/images/joyal-profile.jpg',
  role: 'Computer Science Engineering Student',
  identityLine: 'Computer Science Engineering Student | Developer | AI & ML Enthusiast',
  heroIntro: "HELLO, I'M",
  heroTagline: 'Building experiences with Code, Creativity & AI.',
  heroSummary:
    "I'm a Computer Science Engineering student passionate about software development, artificial intelligence, and building meaningful digital experiences. I enjoy exploring new technologies and turning ideas into practical projects.",
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  education: 'B.E. Computer Science and Engineering',
  expectedGraduation: '2029',
  languages: ['English', 'Tamil', 'Malayalam'],
  email: 'joyaljoshuajj25@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/joyal-joshua-1056aa37a/',
  githubUsername: 'JoyalJoshua',
  githubUrl: 'https://github.com/JoyalJoshua',
  contactFormEndpoint: null,
  aboutParagraphs: [
    "I'm Joyal Joshua, a Computer Science Engineering student from Chennai, India. I'm interested in software development, artificial intelligence, machine learning, and modern web technologies.",
    'I enjoy experimenting with ideas, learning new tools, and developing projects that combine technology with practical problem-solving.',
    'My goal is to continuously improve my technical skills and build meaningful digital experiences.',
  ],
  statusLabel: 'B.E. CSE Student · Class of 2029',
};
