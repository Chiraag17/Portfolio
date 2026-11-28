// ============================================================================
// Project Data — The Observatory
// ============================================================================

import type { Project } from '@/types/project';

export const PROJECTS: Project[] = [
  {
    id: 'blogflow-ai',
    title: 'BlogFlow AI',
    tagline: 'Intelligent content generation pipeline',
    description:
      'An end-to-end AI-powered blogging system that researches topics, generates high-quality articles, runs quality checks, and publishes with human approval.',
    zone: 'build',
    tech: ['Python', 'LangChain', 'OpenAI', 'Next.js', 'PostgreSQL'],
    links: [
      { label: 'GitHub', url: '#', type: 'github' },
    ],
    highlights: [
      'Multi-stage AI pipeline',
      'Human-in-the-loop approval',
      'Automated quality scoring',
    ],
  },
  {
    id: 'rentflix',
    title: 'RentFlix',
    tagline: 'Full-stack property rental platform',
    description:
      'A comprehensive rental listing platform with real-time availability, payment processing, interactive maps, and a complete landlord/tenant experience.',
    zone: 'build',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'MapBox'],
    links: [
      { label: 'GitHub', url: '#', type: 'github' },
    ],
    highlights: [
      'Real-time availability',
      'Payment integration',
      'Interactive maps',
    ],
  },
  {
    id: 'anomaly-detection',
    title: 'Network Anomaly Detection',
    tagline: 'ML-powered cybersecurity system',
    description:
      'An anomaly detection system using autoencoders and isolation forests to identify malicious network traffic patterns in real-time.',
    zone: 'secure',
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NetworkX'],
    links: [
      { label: 'GitHub', url: '#', type: 'github' },
    ],
    highlights: [
      'Autoencoder architecture',
      'Isolation Forest ensemble',
      'Real-time detection pipeline',
    ],
  },
];
