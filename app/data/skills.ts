import type { IconType } from "react-icons";
import { FiMonitor, FiMousePointer, FiTerminal } from "react-icons/fi";
import {
  SiAntdesign, SiChartdotjs, SiCss, SiEslint, SiFigma,
  SiGit, SiGithub, SiGithubactions, SiGsap, SiHtml5, SiJavascript,
  SiJest, SiLighthouse, SiMui, SiNextdotjs, SiOpenai, SiPrettier,
  SiReact, SiRedux, SiTailwindcss, SiTestinglibrary, SiTypescript, SiVercel,
  SiNodedotjs, SiPostgresql, SiMongodb, SiRedis, SiGraphql, SiNpm,
} from "react-icons/si";
import { TbApi, TbDevices } from "react-icons/tb";

export const skillGroups: { title: string; skills: { name: string; icon: IconType }[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Redux", icon: SiRedux },
      { name: "Context API", icon: SiReact },
      { name: "REST APIs", icon: TbApi },
      { name: "GraphQL", icon: SiGraphql },
      { name: "Chart.js", icon: SiChartdotjs },
      { name: "GSAP", icon: SiGsap },
    ],
  },
  {
    title: "Data & Tools",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    title: "UI & Styling",
    skills: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Material UI", icon: SiMui },
      { name: "Ant Design", icon: SiAntdesign },
      { name: "Responsive Design", icon: TbDevices },
      { name: "Component Libraries", icon: FiMonitor },
    ],
  },
  {
    title: "Testing & Quality",
    skills: [
      { name: "Jest", icon: SiJest },
      { name: "React Testing Library", icon: SiTestinglibrary },
      { name: "ESLint", icon: SiEslint },
      { name: "Prettier", icon: SiPrettier },
      { name: "Lighthouse", icon: SiLighthouse },
      { name: "Performance Optimization", icon: FiMonitor },
      { name: "Debugging", icon: FiTerminal },
    ],
  },
  {
    title: "CI/CD & Deployment",
    skills: [
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Vercel", icon: SiVercel },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "npm", icon: SiNpm },
    ],
  },
  {
    title: "Design & Development",
    skills: [
      { name: "Figma", icon: SiFigma },
      { name: "Cursor", icon: FiMousePointer },
      { name: "Codex", icon: FiTerminal },
      { name: "ChatGPT", icon: SiOpenai },
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      { name: "Reusable Components", icon: SiReact },
      { name: "State Management", icon: SiRedux },
      { name: "Production Debugging", icon: FiTerminal },
      { name: "Code Reviews", icon: SiGit },
      { name: "Sprint Planning & Agile", icon: FiMonitor },
    ],
  },
];

