import Link from "next/link";
import HeroDecorations from "./components/HeroDecorations";
import SkillsSlider from "./components/SkillsSlider";
import { resume } from "./data/resume";
import { FiCheck, FiCode, FiLayers, FiMonitor, FiGlobe } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiTypescript } from "react-icons/si";
import ProjectGrid, { ProjectVisual } from "./components/ProjectGrid";

const questions = [
  ["What do you build?", "I build web products including Lestow, an AI website builder with editable layouts, live previews, and custom-domain publishing, and VisitsVisa, a visa application platform covering 190+ destinations."],
  ["What technologies do you work with?", "I work with React.js, Next.js, TypeScript, and Node.js, with PostgreSQL, MongoDB, and Redis for data. My toolkit also includes Tailwind CSS, Redux, REST APIs, GraphQL, Jest, and React Testing Library."],
  ["What does working together look like?", "We start with your goals and the people using your product. I turn requirements into reusable components, build and test the experience across screen sizes, and refine it with your feedback."],
  ["Where can I see your experience?", "Visit the Experience page for my roles at CSS Founder and Get Web India, and my October–December 2022 internship at My Growthacking."],
  ["How can I get in touch?", "Email me at muneebkhan9569@gmail.com or connect with me on LinkedIn. Tell me a little about your project and what you have in mind."],
];

export default function Home() {
  return (
    <>
      <section className="tamara-hero" aria-labelledby="intro-title">
        <div className="tamara-hero-heading">
          <HeroDecorations />
          <h1 id="intro-title">Predictable state.<br />Reliable software.</h1>
          <p>I’m Muneeb. I build complex workflows with clear API contracts,<br className="desktop-break" /> predictable state, and tested releases.</p>
          <span className="hero-engineering-meta">Software Engineer · {resume.experience}</span>
          <a className="button hero-cta" href="#projects">Explore my work</a>
        </div>
        <div className="tamara-hero-art">
          <div className="hero-art-topline"><span>EDITOR STATE → LIVE PREVIEW</span><span>BUILT FOR PRODUCTION</span></div>
          <div className="hero-editor"><ProjectVisual index={0} /></div>
          <div className="floating-pill pill-first"><FiCheck aria-hidden="true" /> Reusable components</div>
          <div className="floating-pill pill-second"><FiMonitor aria-hidden="true" /> Loading. Empty. Error.</div>
          <div className="hero-experience-card"><div className="experience-card-icon"><FiCode aria-hidden="true" /></div><strong>{resume.experience}</strong><span>Building web products and shipping weekly.</span><Link href="/experience">Meet your developer</Link></div>
          <div className="hero-react-token"><SiReact aria-hidden="true" /></div>
          <div className="hero-art-caption"><span>Editing workflows. Shared state. Immediate feedback.</span><span>Lestow / Website editor</span></div>
        </div>
      </section>
      <section className="tamara-benefits" aria-labelledby="benefits-title" data-reveal>
        <h2 id="benefits-title">Good software handles what happens between clicks: state changes, failed requests, and the next release.</h2>
        <div className="benefit-grid">
          <Link href="/tech" className="benefit-card benefit-purple"><span className="card-kicker">COMPONENT ARCHITECTURE</span><h3>Shared patterns.<br />Consistent behavior.</h3><div className="benefit-art code-art" aria-hidden="true"><FiCode /><span>&lt; reusable by design /&gt;</span></div><span className="card-bottom">One fix, reused across products.</span></Link>
          <Link href="/projects" className="benefit-card benefit-pink"><span className="card-kicker">REAL APPLICATION STATES</span><h3>Loading. Empty.<br />Error. Ready.</h3><div className="benefit-art devices-art" aria-hidden="true"><div className="device-desktop"><i /><i /><i /></div><div className="device-phone"><i /><i /></div></div><span className="card-bottom">Build the states users actually reach.</span></Link>
          <Link href="/experience" className="benefit-card benefit-mint"><span className="card-kicker">EXPERIENCE THAT COUNTS</span><h3>Build. Test.<br />Release.</h3><div className="benefit-art experience-art" aria-hidden="true"><span>4</span><FiLayers /></div><span className="card-bottom">{resume.experience}</span></Link>
          <a href="mailto:muneebkhan9569@gmail.com" className="benefit-card benefit-blue"><span className="card-kicker">PRODUCTION OWNERSHIP</span><h3>Trace the issue.<br />Fix the cause.</h3><div className="benefit-art chat-art" aria-hidden="true"><span>Reproduce the issue.</span><span>Test the fix.</span></div><span className="card-bottom">Debug, verify, and ship the change.</span></a>
        </div>
      </section>
      <section id="projects" className="tamara-work" aria-labelledby="projects-title" data-reveal>
        <div className="tamara-section-heading"><h2 id="projects-title">Engineering decisions.<br />Working products.</h2><p>Website editing, API integration, and publishing workflows.<br className="desktop-break" /> A closer look at what I built and how it works.</p></div>
        <ProjectGrid limit={2} />
        <Link className="button button-outline all-projects" href="/projects">Explore all projects</Link>
      </section>
      <section id="about" className="tamara-about" aria-labelledby="about-title" data-reveal>
        <div className="about-orbit" aria-hidden="true"><div className="orbit-circle" /><span className="orbit-center">m.</span><span className="orbit-tech orbit-react"><SiReact /></span><span className="orbit-tech orbit-next"><SiNextdotjs /></span><span className="orbit-tech orbit-ts"><SiTypescript /></span><span className="orbit-tech orbit-code"><FiCode /></span></div>
        <div><span className="card-kicker">ENGINEERING OWNERSHIP</span><h2>From editor state<br />to production<br />releases.</h2><p>I’m {resume.name}, a Software Engineer based in {resume.location}, with 4 years of experience. At CSS Founder, I own Lestow’s editor, live preview, and custom-domain publishing.</p><p>I maintain a shared component library across Lestow and 2–3 client projects, work with backend engineers on API contracts, and protect weekly releases with Jest, React Testing Library, ESLint, and GitHub Actions.</p><p>My journey began as an intern at My Growthacking, followed by a Frontend Software Engineer role at Get Web India.</p><p><strong>{resume.achievement}</strong></p><a className="button" href={resume.url} target="_blank" rel="noopener noreferrer">View my résumé</a></div>
      </section>
      <section className="tamara-stack" aria-labelledby="stack-title" data-reveal><div><span className="card-kicker">MY EVERYDAY TOOLKIT</span><h2 id="stack-title">Tools chosen<br />for the problem.</h2><p>React and TypeScript for interfaces. Clear contracts for APIs. Tests and CI checks before release.</p><Link className="button button-outline" href="/tech">Explore my skills</Link></div><SkillsSlider /></section>
      <section className="tamara-faq" aria-labelledby="faq-title" data-reveal><h2 id="faq-title">Questions you might ask</h2><div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
      <section className="tamara-contact" aria-labelledby="contact-title" data-reveal><FiGlobe aria-hidden="true" /><span className="card-kicker">LET’S WORK ON THE HARD PART</span><h2 id="contact-title">A complex workflow?<br />Let’s work through it.</h2><p>Tell me about the product, the constraints, and what needs to work.</p><a className="button" href="mailto:muneebkhan9569@gmail.com">Let’s talk</a></section>
    </>
  );
}
