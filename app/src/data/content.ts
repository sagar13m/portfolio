// Personal content for Sagar. Edit this file to keep the portfolio current.
export const profile = {
  name: "Gunduboyina Sagar Reddy",
  displayName: "Sagar Reddy",
  title: "Full Stack Developer | Applied AI",
  tagline: "Building reliable web and mobile products, cloud APIs, and AI-powered experiences.",
  intro: "I have 2+ years of combined experience across employment, internship, independent product development and freelance work, including one year of full-time employment. Based in Hyderabad, India.",
  location: "Hyderabad, India",
  availability: "Open to full-time opportunities · Immediate joiner",
  github: "https://github.com/sagar13m",
  linkedin: "https://www.linkedin.com/in/gunduboyina-sagar-reddy/",
  resume: `${import.meta.env.BASE_URL}assets/Gunduboyina-Sagar-Reddy-Resume.pdf`,
  email: "sagargunduboyina@gmail.com",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const about = [
  "I’m a full stack developer with hands-on experience building React and React Native applications, Node.js REST APIs and cloud-based services. At Dyadic Health, I contributed to CareDyad, a production healthcare application, from feature development and integrations to mobile releases.",
  "I independently built SplitArcX, an expense-splitting app available on Google Play. I work across its React Native app, Next.js website, AWS serverless backend and AI-assisted expense capture using OpenAI.",
  "I also deliver client websites and e-commerce solutions, and develop practical Generative AI products such as Knowvia AI, a document intelligence platform that combines RAG, vector search and LLM integration. I’m interested in full stack, frontend, applied AI and Forward Deployed Engineer opportunities.",
];

export const experience = {
  role: "Full Stack Developer",
  company: "Dyadic Health Private Limited",
  period: "Jan 2025 – Dec 2025",
  location: "Full-time",
  summary: "Contributed to CareDyad, a production healthcare application, with a focus on mobile user experiences, service integrations and release reliability.",
  areas: [
    { title: "Mobile & frontend", points: ["Built caregiver dashboards and mood tracking in React Native and TypeScript.", "Implemented subscriptions, notifications and account deletion workflows.", "Refined components and resolved application bugs."] },
    { title: "API & AI integrations", points: ["Integrated healthcare REST APIs and LLM-powered frontend features.", "Integrated payment gateways and push notifications.", "Worked with backend services to connect application workflows."] },
    { title: "Release engineering", points: ["Managed EAS builds and iOS and Android releases.", "Monitored crashes, addressed defects and delivered hotfixes."] },
    { title: "Cloud & collaboration", points: ["Contributed to AWS infrastructure.", "Participated in team development and coordinated application delivery."] },
  ],
};

export const internship = {
  role: "Software Developer Intern", company: "Dyadic Health Private Limited",
  period: "Oct 2024 – Dec 2024", location: "Internship",
  points: ["Refactored React.js components and integrated REST services.", "Resolved bugs and participated in Agile sprints and code reviews."],
};

export const currentExperience = [
  { role: "Independent Full Stack Developer", company: "SplitArcX", period: "Jan 2026 – Present", location: "Independent product", points: ["Built and launched an Android expense-splitting product; maintain its React Native app and Next.js website.", "Developed serverless REST APIs with Node.js, AWS Lambda, API Gateway and DynamoDB; integrated OpenAI, Cognito and S3.", "Implemented exchange rates and locale-aware formatting for eight currencies."] },
  { role: "Freelance Full Stack Developer", company: "Self-employed", period: "May 2026 – Present", location: "Client delivery", points: ["Deliver business websites and e-commerce solutions using Next.js, WordPress and WooCommerce.", "Integrate Razorpay and WhatsApp enquiry workflows; use Python and Selenium for live metal-rate data.", "Selected client work: Adharva Jewels, Blackbeads.in, The First Craft and Magantix Solutions."] },
];

export type Visual = "care" | "integrations" | "release" | "splitarcx" | "knowvia" | "commerce" | "business";

export const caseStudies = [
  {
    title: "CareDyad — healthcare app development",
    description: "Contributed to caregiver-facing workflows in a production healthcare mobile application. The illustration represents a high-level workflow, not private company data.",
    visual: "care" as const,
    contributions: ["React Native and TypeScript screens", "Caregiver dashboards and mood tracking", "Notification and account-management experiences"],
    technologies: ["React Native", "TypeScript", "REST APIs"],
  },
  {
    title: "Connecting mobile features to services",
    description: "Integrated application features with healthcare APIs, LLM capabilities, payment and notification services.",
    visual: "integrations" as const,
    contributions: ["Frontend LLM integration", "Third-party payment integration", "Healthcare REST APIs and push notifications"],
    technologies: ["React Native", "REST APIs", "LLM integration"],
  },
  {
    title: "Mobile release and reliability",
    description: "Supported the mobile release lifecycle, including application builds, deployment, crash monitoring and production fixes.",
    visual: "release" as const,
    contributions: ["EAS builds for iOS and Android", "Mobile release management", "Crash monitoring and hotfixes", "AWS infrastructure contribution"],
    technologies: ["Expo", "EAS", "iOS", "Android", "AWS"],
  },
];

export type Project = {
  title: string; description: string; media: Visual; technologies: string[];
  source?: string; live?: string; store?: string; note?: string; label: string;
};

export const personalProjects: Project[] = [
  {
    title: "SplitArcX", label: "Independent product · Google Play",
    description: "An expense-splitting app with AI-assisted voice, receipt and payment screenshot capture. Built the React Native experience, Next.js website, serverless Node.js APIs and multi-currency support.",
    media: "splitarcx",
    technologies: ["React Native", "Next.js", "Node.js", "AWS Lambda", "DynamoDB", "OpenAI"],
    live: "https://splitarcx.com/", store: "https://play.google.com/store/apps/details?id=com.splitarcx.app",
  },
  {
    title: "Knowvia AI",
    label: "Generative AI Product · Deployed Application",
    description:
      "Developed a full-stack AI-powered document intelligence platform featuring Retrieval-Augmented Generation (RAG), hybrid search, OCR, contextual conversations, source citations and authenticated private workspaces. Deployed on AWS with automated testing and application observability.",
    media: "knowvia",
    technologies: [
      "Next.js",
      "TypeScript",
      "Material UI",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "OpenAI",
      "Docker",
      "AWS",
    ],
    source: "https://github.com/sagar13m/knowvia-ai",
    live: "https://knowvia-ai.duckdns.org/",
  },
];

export const clientProjects: Project[] = [
  {
    title: "Adharva Jewels",
    label: "Client project",
    description: "Business website for a jewellery brand.",
    media: "business",
    technologies: ["Business website"],
    live: "https://adharvajewels.com/",
  },
  {
    title: "Blackbeads.in",
    label: "Client project",
    description: "E-commerce website for Adharva Jewels’ sub-brand.",
    media: "commerce",
    technologies: ["E-commerce"],
    live: "https://blackbeads.in/",
  },
  {
    title: "The First Craft",
    label: "Client project",
    description: "Client website development and web presence.",
    media: "business",
    technologies: ["Website development"],
    live: "https://www.thefirstcraft.com/",
  },
  {
    title: "Magantix Solutions",
    label: "Client project",
    description: "Client website development and web presence.",
    media: "business",
    technologies: ["Website development"],
    live: "https://www.magantixsolutions.com/",
  },
];

export const coreStack = ["React.js", "Next.js", "React Native", "TypeScript", "Node.js", "Python", "AWS"];

export type Level = "work" | "projects" | "academic";
export const levels: Record<Level, string> = {
  work: "Professional & client work",
  projects: "Independent products & projects",
  academic: "Academic foundation",
};
export type Skill = { name: string; level: Level };
const at = (level: Level) => (...names: string[]): Skill[] => names.map((name) => ({ name, level }));
const work = at("work");
const projects = at("projects");
const academic = at("academic");
export const skillGroups: { title: string; skills: Skill[] }[] = [
  { title: "Frontend & mobile", skills: [...work("React.js", "React Native", "TypeScript", "JavaScript", "Expo", "HTML5", "CSS3", "Next.js"), ...projects("Material UI")] },
  { title: "Backend & data", skills: [...work("REST API development", "API integration", "Python"), ...projects("Node.js", "Express.js", "FastAPI", "PostgreSQL", "pgvector", "DynamoDB")] },
  { title: "Applied AI", skills: [...work("LLM integration"), ...projects("OpenAI", "Voice transcription", "OCR", "RAG", "Embeddings", "Hybrid search")] },
  { title: "Cloud & delivery", skills: [...work("AWS", "Git", "GitHub", "Postman", "EAS"), ...projects("AWS Lambda", "API Gateway", "Cognito", "S3", "Lightsail", "Docker", "GitHub Actions")] },
  { title: "Client solutions", skills: work("WordPress", "WooCommerce", "Razorpay", "Selenium") },
  { title: "CS foundation", skills: academic("Computer networks", "Operating systems", "Database management systems", "Cyber Security") },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science and Engineering (Cyber Security)",
  school: "Vignan's Foundation for Science, Technology & Research (Deemed to be University)",
  graduated: "Jul 2020 – Jun 2024",
  results: [{ label: "CGPA", value: "8.34 / 10" }],
};
