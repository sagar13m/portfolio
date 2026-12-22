import { Cloud, Database, FileText, Smartphone, CodeXml, Check, Bell, HeartPulse, Sparkles, ShoppingBag, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Visual } from "../data/content";

/** The template's animated architecture-illustration component, personalized for Sagar's work. */
const box = { fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 };
const title = { fill: "var(--text)", fontSize: 13, fontWeight: 650 };
const note = { fill: "var(--muted)", fontSize: 11 };
type Node = { x: number; y: number; title: string; sub: string; icon: LucideIcon };
function NodeBox({ x, y, title: label, sub, icon: Icon }: Node) {
  return <g>
    <rect x={x} y={y} width="126" height="82" rx="12" {...box} />
    <Icon x={x+51} y={y+9} width={24} height={24} strokeWidth={1.6} color="var(--accent)" />
    <text x={x+63} y={y+50} textAnchor="middle" {...title}>{label}</text>
    <text x={x+63} y={y+66} textAnchor="middle" {...note}>{sub}</text>
  </g>;
}
function Wire({ d, delay = 0 }: { d: string; delay?: number }) {
  return <g>
    <path d={d} fill="none" stroke="var(--muted)" strokeOpacity=".42" strokeWidth="2"/>
    <path d={d} pathLength="100" className="packet" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" style={{animationDelay:`${delay}s`}}/>
  </g>;
}
function Pipeline({ nodes, caption }: { nodes: Omit<Node,"x"|"y">[]; caption: string }) {
  return <>
    <Wire d="M143 127 H157" />
    <Wire d="M283 127 H297" delay={.65} />
    {nodes.map((node,i) => <NodeBox key={node.title} {...node} x={17+i*140} y={86}/>)}
    <text x="220" y="62" textAnchor="middle" {...title}>{caption}</text>
  </>;
}
function Care() {
  return <Pipeline caption="Connected caregiver experience" nodes={[
    {title:"Caregiver",sub:"React Native",icon:Smartphone},
    {title:"Care workflows",sub:"REST services",icon:HeartPulse},
    {title:"Updates",sub:"Notifications",icon:Bell},
  ]}/>;
}
function Integrations() {
  return <>
    <Wire d="M143 127 H200 C222 127 235 66 297 66"/>
    <Wire d="M143 127 H200 C222 127 235 188 297 188" delay={1.2}/>
    <NodeBox x={17} y={86} title="Mobile app" sub="TypeScript" icon={Smartphone}/>
    <circle cx="196" cy="127" r="18" fill="var(--accent)" className="hub-ring"/>
    <circle cx="196" cy="127" r="18" fill="var(--accent)"/>
    <CodeXml x={186} y={117} width={20} height={20} color="var(--on-accent)"/>
    <NodeBox x={297} y={25} title="LLM features" sub="AI integration" icon={Sparkles}/>
    <NodeBox x={297} y={147} title="Services" sub="API integration" icon={Cloud}/>
  </>;
}
function Release() {
  return <Pipeline caption="Mobile delivery workflow" nodes={[
    {title:"App build",sub:"Expo / EAS",icon:CodeXml},
    {title:"Release",sub:"iOS & Android",icon:Smartphone},
    {title:"Monitor",sub:"Fix & iterate",icon:Check},
  ]}/>;
}
function SplitArcX() {
  return <Pipeline caption="AI-assisted expense capture" nodes={[
    {title:"Expense input",sub:"Voice · receipt",icon:Smartphone},
    {title:"AI extraction",sub:"OpenAI",icon:Sparkles},
    {title:"Expense data",sub:"AWS / DynamoDB",icon:Database},
  ]}/>;
}
function Knowvia() {
  return <Pipeline caption="Retrieval-augmented generation" nodes={[
    {title:"Documents",sub:"Text · OCR",icon:FileText},
    {title:"Hybrid search",sub:"FastAPI · pgvector",icon:Database},
    {title:"Cited answer",sub:"LLM + sources",icon:Sparkles},
  ]}/>;
}
function Commerce() {
  return <Pipeline caption="E-commerce workflow" nodes={[
    {title:"Storefront",sub:"Online shopping",icon:Globe},
    {title:"Catalogue",sub:"Product discovery",icon:ShoppingBag},
    {title:"Order",sub:"Checkout",icon:Check},
  ]}/>;
}
function Business() {
  return <Pipeline caption="Business website" nodes={[
    {title:"Website",sub:"Responsive design",icon:Globe},
    {title:"Services",sub:"Business content",icon:FileText},
    {title:"Enquiries",sub:"Customer reach",icon:Bell},
  ]}/>;
}
const visuals = {
  care: { Art: Care, label: "Illustrative caregiver workflow" },
  integrations: { Art: Integrations, label: "Illustrative mobile integration flow" },
  release: { Art: Release, label: "Illustrative mobile release workflow" },
  splitarcx: { Art: SplitArcX, label: "SplitArcX conceptual expense capture workflow" },
  knowvia: { Art: Knowvia, label: "Knowvia AI conceptual retrieval pipeline" },
  commerce: { Art: Commerce, label: "Illustrative e-commerce workflow" },
  business: { Art: Business, label: "Illustrative business website workflow" },
};
export function CaseVisual({ name }: { name: Visual }) {
  const { Art, label } = visuals[name];
  return <svg viewBox="0 0 440 254" role="img" aria-label={label} className="mx-auto w-full max-w-[32rem]"><Art /></svg>;
}
