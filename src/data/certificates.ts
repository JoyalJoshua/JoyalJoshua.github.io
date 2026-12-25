export type CertificateCategory =
  'All' | 'Cloud Computing' | 'AI & Machine Learning' | 'Technical Training';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'All'>;
  completionDate: string;
  validUntil?: string;
  credentialId?: string;
  description: string;
  /** Path under public/certificates/images/ (e.g. '/certificates/images/oracle.jpg') */
  image?: string;
  /** Path under public/certificates/pdfs/ (e.g. '/certificates/pdfs/oracle.pdf') */
  pdfUrl?: string;
  /** Verified external credential URL when available */
  verificationUrl?: string;
  /** Set to false once backed by a real verified certificate file & details */
  isPlaceholder: boolean;
}

export const certificateCategories: CertificateCategory[] = [
  'All',
  'Cloud Computing',
  'AI & Machine Learning',
  'Technical Training',
];

/**
 * Real certificates stored in public/certificates/images/.
 * Add future certificates by saving files to public/certificates/images/ or pdfs/
 * and appending verified entries below.
 */
export const certificates: CertificateItem[] = [
  {
    id: 'oracle-oci-ai-foundations-associate',
    title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    issuer: 'Oracle University',
    category: 'Cloud Computing',
    completionDate: 'December 01, 2026',
    validUntil: 'December 01, 2028',
    credentialId: '103584349OCI26AICFA',
    description:
      'Oracle Certified Foundations Associate credential recognizing foundational knowledge of Oracle Cloud Infrastructure and artificial intelligence concepts.',
    image: '/certificates/images/oracle-oci-ai-foundations-associate.jpg',
    isPlaceholder: false,
  },
  {
    id: 'aws-cloud-practitioner-practice-exam',
    title: 'Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'AWS Training & Certification',
    category: 'Cloud Computing',
    completionDate: 'October 15, 2026',
    description:
      'Completion certificate for the AWS Certified Cloud Practitioner (CLF-C02 - English) Official Practice Exam.',
    image: '/certificates/images/aws-cloud-practitioner-practice-exam.jpg',
    isPlaceholder: false,
  },
  {
    id: 'uniathena-master-chatgpt',
    title: 'Master ChatGPT',
    issuer: 'UniAthena · Athena Global Education',
    category: 'AI & Machine Learning',
    completionDate: 'July 26, 2026',
    credentialId: '9320-7674-8135',
    description:
      'Blockchain-verified course completion certificate covering practical applications of ChatGPT, developed and delivered by UniAthena.',
    image: '/certificates/images/uniathena-master-chatgpt.jpg',
    isPlaceholder: false,
  },
  {
    id: 'simplilearn-generative-ai-literacy',
    title: 'SkillQuest - Generative AI Literacy',
    issuer: 'Simplilearn SkillUp',
    category: 'AI & Machine Learning',
    completionDate: '2026',
    description:
      'Certificate of Accomplishment for passing the SkillQuest assessment demonstrating foundational generative AI literacy.',
    image: '/certificates/images/simplilearn-generative-ai-literacy.jpg',
    isPlaceholder: false,
  },
  {
    id: 'tata-forage-data-visualisation',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata · Forage',
    category: 'Technical Training',
    completionDate: 'April 6, 2026',
    credentialId: 'r8BarsMcv3mMSbjJ8',
    description:
      'Certificate of Completion for practical tasks in framing business scenarios, choosing the right visuals, creating effective visuals, and communicating insights and analysis.',
    image: '/certificates/images/tata-forage-data-visualisation.png',
    isPlaceholder: false,
  },
];
