import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import ContactLinks from "./components/ContactLinks";
import ProjectGrid from "./components/ProjectGrid";
import StackIllustration from "./components/StackIllustration";
import ExperienceOverview from "./components/ExperienceOverview";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="hero-experience-badge"><span className="status-dot" /><strong>3+</strong><span>years of experience</span></p>
          <h1 id="intro-title">Hola, I’m<br /><span>Muneeb.</span><span className="title-spark" aria-hidden="true">✳</span></h1>
          <p className="hero-role">Frontend Software Engineer</p>
          <p className="hero-description">I build web products that make complex tasks easier to complete. From creating a website to applying for a visa, I focus on clear steps, useful details, and an experience people can navigate with confidence.</p>
          <ContactLinks />
          <a className="hero-current-project" href="https://lestow.com/" target="_blank" rel="noopener noreferrer"><span className="status-dot" /><span>Currently building <strong>Lestow.com</strong></span><FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
        <StackIllustration />
        <div className="hero-bottom"><span className="eyebrow">3+ years of experience</span><a href="#about" className="scroll-link" aria-label="Scroll to About"><FiArrowDown aria-hidden="true" /></a><span className="eyebrow hero-index">PORTFOLIO / 001</span></div>
      </section>
      <ExperienceOverview />
      <section id="about" className="about-section section-block" aria-labelledby="about-title" data-reveal>
        <div className="section-label"><span>01 /</span><h2 id="about-title">About</h2></div>
        <div className="about-copy">
          <p className="about-lead">I began my career in 2023 as a Frontend UI Developer at <strong>Get Web India</strong>, then joined <strong>CSS Founder</strong> as a Frontend Software Engineer. Working on visual editors, multi-step forms, and reusable components has taught me to consider how each feature fits into the wider product.</p>
          <p className="body-copy">I join customer conversations, turn their concerns into practical changes, and work with the team to decide what matters most. I take responsibility for seeing features through implementation and release, then use feedback to guide what comes next.</p>
          <a className="button button-outline resume-link" href="https://muneeb-hk1.github.io/resume/muneeb_sde_resume.pdf" target="_blank" rel="noopener noreferrer">Read my résumé <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
      <section id="projects" className="projects-section section-block" aria-labelledby="projects-title" data-reveal>
        <div className="section-heading"><div><p className="section-label">02 / Selected work</p><h2 id="projects-title" className="section-title">Projects<span className="accent-period">.</span></h2></div><Link className="text-link" href="/projects">Projects <FiArrowUpRight aria-hidden="true" /></Link></div>
        <ProjectGrid />
      </section>
    </>
  );
}
