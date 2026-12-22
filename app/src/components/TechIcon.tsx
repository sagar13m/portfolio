import { Binary, Blocks, Cloud, CodeXml, Cpu, Database, KeyRound, Network, Plug, Puzzle, Shuffle, Webhook, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  siDocker, siExpo, siFastapi, siGithubactions, siWordpress, siBootstrap, siC, siCplusplus, siCss, siCursor, siDjango, siExpress, siFirebase, siFlask, siGit, siGithub, siHtml5,
  siJavascript, siLinux, siMongodb, siMysql, siNextdotjs, siNodedotjs, siOpenjdk, siPostgresql, siPostman, siPython, siReact,
  siSupabase, siTailwindcss, siTypescript,
} from "simple-icons";
import { GlyphIcon } from "./BrandIcons";

const brands: Record<string, { path: string; hex: string }> = {
  Python: siPython,
  "React Native": siReact,
  Expo: siExpo,
  FastAPI: siFastapi,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
  WordPress: siWordpress,
  C: siC,
  "C++": siCplusplus,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "Next.js": siNextdotjs,
  HTML5: siHtml5,
  CSS3: siCss,
  "React.js": siReact,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  Flask: siFlask,
  "Django / DRF": siDjango,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Supabase: siSupabase,
  "Firebase Firestore": siFirebase,
  Git: siGit,
  GitHub: siGithub,
  Cursor: siCursor,
  Postman: siPostman,
  "Linux / command line": siLinux,
};

// Concepts, and products whose logos are not in simple-icons.
const symbols: Record<string, LucideIcon> = {
  "REST API development": Webhook,
  "API integration": Plug,
  "Authentication and authorization": KeyRound,
  "Supabase Edge Functions": Zap,
  SQL: Database,
  AWS: Cloud,
  "AWS Lambda": Zap,
  "API Gateway": Webhook,
  Cognito: KeyRound,
  S3: Cloud,
  Lightsail: Cloud,
  DynamoDB: Database,
  pgvector: Database,
  "LLM integration": Blocks,
  OpenAI: Blocks,
  RAG: Network,
  Embeddings: Binary,
  "Hybrid search": Database,
  "Database migration": Shuffle,
  "Cloud infrastructure": Cloud,
  "VS Code": CodeXml,
  "Data structures and algorithms": Binary,
  "Object-oriented programming": Blocks,
  "Database management systems": Database,
  "Operating systems": Cpu,
  "Computer networks": Network,
  "Problem solving": Puzzle,
};

/** Near-black logos would vanish on the dark theme, so they use the text colour. */
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 60 ? undefined : `#${hex}`;
}

export function TechIcon({ name, className = "size-5" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) return <GlyphIcon path={brand.path} color={brandColor(brand.hex)} className={className} />;
  const Symbol = symbols[name] ?? CodeXml;
  return <Symbol aria-hidden="true" className={`shrink-0 text-accent ${className}`} />;
}
