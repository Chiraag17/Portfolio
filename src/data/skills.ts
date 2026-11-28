// ============================================================================
// Skills Data — The Observatory
// ============================================================================

export interface SkillCategory {
  label: string;
  skills: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    label: 'AI / ML',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'LangChain', 'NLP', 'Computer Vision'],
  },
  {
    label: 'Backend',
    skills: ['Python', 'Node.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'System Design'],
  },
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS'],
  },
  {
    label: 'Infrastructure',
    skills: ['Docker', 'AWS', 'CI/CD', 'Git', 'Linux'],
  },
];
