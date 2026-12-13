export const portfolioSections = ["About", "Work", "Expertise", "Path", "Contact"] as const;

export const education = {
  institution: "Institution details to be confirmed",
  program: "Computer Science · Artificial Intelligence & Machine Learning",
  status: "UNDERGRADUATE",
};

export const projects = [
  {
    name: "BlogFlow AI",
    slug: "blogflow-ai",
    category: "AI / CONTENT SYSTEMS",
    mark: "B.",
    description: "An AI-powered content creation and automation platform combining research, writing workflows and publishing integrations.",
    stack: ["Next.js", "TypeScript", "LangGraph", "Gemini", "PostgreSQL"],
  },
  {
    name: "RENTFLIX",
    slug: "rentflix",
    category: "PRODUCT / WEB APPLICATION",
    mark: "R.",
    description: "A full-stack rental finder designed to make discovering and evaluating places to rent more straightforward.",
    stack: ["Next.js", "Supabase", "Google Maps", "Payments"],
  },
  {
    name: "AUV Network Security",
    slug: "auv-network-security",
    category: "MACHINE LEARNING / SECURITY",
    mark: "A.",
    description: "A machine learning exploration of cyberattack and anomaly detection using established security datasets.",
    stack: ["Python", "Autoencoders", "Isolation Forest", "Security datasets"],
  },
];

export const expertise = [
  { number: "01", title: "Intelligent systems", items: ["Machine learning", "LLM workflows", "Data exploration"] },
  { number: "02", title: "Product engineering", items: ["TypeScript", "Next.js", "Node.js", "API integration"] },
  { number: "03", title: "Data & platforms", items: ["PostgreSQL", "Prisma", "Supabase"] },
  { number: "04", title: "Interface craft", items: ["Responsive UI", "Interaction design", "Accessibility"] },
];
