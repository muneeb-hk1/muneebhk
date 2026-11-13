import type { IconType } from "react-icons";
import { FiMonitor, FiMousePointer, FiTerminal } from "react-icons/fi";
import {
  SiAntdesign, SiBootstrap, SiChartdotjs, SiCss, SiEslint, SiFigma,
  SiGit, SiGithub, SiGithubactions, SiGsap, SiHtml5, SiJavascript,
  SiJest, SiLighthouse, SiMui, SiNextdotjs, SiOpenai, SiPrettier,
  SiReact, SiRedux, SiTailwindcss, SiTestinglibrary, SiTypescript, SiVercel,
} from "react-icons/si";
import { TbApi, TbDevices } from "react-icons/tb";
import styles from "./Skills.module.css";

const skillGroups: { title: string; skills: { name: string; icon: IconType }[] }[] = [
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
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Context API", icon: SiReact },
      { name: "Chart.js", icon: SiChartdotjs },
      { name: "GSAP", icon: SiGsap },
    ],
  },
  {
    title: "UI & Styling",
    skills: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Material UI", icon: SiMui },
      { name: "Ant Design", icon: SiAntdesign },
      { name: "Responsive Design", icon: TbDevices },
      { name: "Bootstrap", icon: SiBootstrap },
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
    ],
  },
  {
    title: "CI/CD & Deployment",
    skills: [
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Vercel", icon: SiVercel },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },
  {
    title: "Tools & AI",
    skills: [
      { name: "REST APIs", icon: TbApi },
      { name: "Figma", icon: SiFigma },
      { name: "Cursor", icon: FiMousePointer },
      { name: "Codex", icon: FiTerminal },
      { name: "ChatGPT", icon: SiOpenai },
      { name: "Browser DevTools", icon: FiMonitor },
    ],
  },
];

export default function Skills() {
  return (
    <section className="inner-page" aria-labelledby="skills-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> Tools I work with</p>
        <h1 id="skills-title" className="page-title">Skills<span className="accent-period">.</span></h1>
        <p className="body-copy">The stack I use to build, refine, and ship web experiences.</p>
        <span className="page-index" aria-hidden="true">01 / TOOLKIT</span>
      </div>
      <div className={styles.grid}>
        {skillGroups.map((group, index) => (
          <section key={group.title} className={styles.card} aria-labelledby={`skill-group-${index}`} data-reveal>
            <div className={styles.heading}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2 id={`skill-group-${index}`} className={styles.title}>{group.title}</h2>
            </div>
            <ul className={styles.skills}>
              {group.skills.map(({ name, icon: Icon }) => (
                <li key={name} className={styles.skill}>
                  <span className={styles.icon}><Icon aria-hidden="true" /></span>
                  <span className={styles.name}>{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
