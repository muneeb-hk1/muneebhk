import Link from "next/link";
import HeroAurora from "./components/HeroAurora";
import ProjectGrid, { ProjectVisual } from "./components/ProjectGrid";
import { data, selectedWork } from "../data";
import { FiArrowUpRight, FiFileText, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

const { profile, shipsafer, pages, labels } = data;
const home = pages.home;

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro-title">
        <HeroAurora />
        <div className="hero-content">
          <div className="hero-mark" aria-hidden="true"></div>
          {/* <p className="hero-kicker">{profile.availability}</p> */}
          <h1 id="intro-title">{profile.name}<em>.</em></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-positioning">{profile.positioning}</p>
          <p className="hero-description">{profile.heroDescription}</p>
         
        </div>
      </section>

      <section id="shipsafer" className="flagship-section" aria-labelledby="flagship-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{shipsafer.flagship}</p>
          <Link className="section-link" href={shipsafer.caseStudy}>{home.shipsaferCaseStudy} <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="flagship-grid">
          <div className="flagship-copy">
            <p className="hero-role">{shipsafer.status}</p>
            <h2 id="flagship-title">{shipsafer.title}</h2>
            <p className="flagship-subtitle">{shipsafer.subtitle}</p>
            <p className="what-is-statement flagship-tagline">{shipsafer.tagline}</p>
            <p className="what-is-copy">{shipsafer.summary}</p>
            <div className="build-tags">
              {shipsafer.tags.map((tag) => <span key={tag} className="build-tag">{tag}</span>)}
            </div>
            <div className="hero-actions flagship-actions">
              <Link className="button" href={shipsafer.caseStudy}>{home.shipsaferExplore} <FiArrowUpRight aria-hidden="true" /></Link>
              <a className="button button-outline" href={shipsafer.live} target="_blank" rel="noopener noreferrer">{home.shipsaferLive}</a>
            </div>
          </div>
          <Link className="flagship-visual" href={shipsafer.caseStudy} aria-label="Read the ShipSafer case study">
            <ProjectVisual visual="shipsafer" />
          </Link>
        </div>
      </section>

      <section id="about" className="what-is" aria-labelledby="about-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{home.aboutKicker}</p>
          <Link className="section-link" href="/experience">{home.aboutLink} <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <h2 id="about-title" className="what-is-statement">{profile.aboutTitle}</h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="what-is-copy">{paragraph}</p>
        ))}
      </section>

      <section id="projects" className="builds-section" aria-labelledby="projects-title" data-reveal>
        <div className="builds-grid selected-builds">
          <div className="builds-head-cell">
            <h2 id="projects-title">{home.projectsTitle}</h2>
            <p>{home.projectsCopy}</p>
            <Link className="builds-head-cta" href="/projects">{home.projectsCta}</Link>
          </div>
          <ProjectGrid projects={selectedWork} />
        </div>
      </section>

      <section id="experience" className="experience-home" aria-labelledby="experience-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{home.experienceKicker}</p>
          <Link className="section-link" href="/experience">{home.experienceLink} <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <h2 id="experience-title">{home.experienceTitle}</h2>
        <div className="experience-list">
          {data.experience.map((experience, index) => (
            <article key={experience.company} className="experience-row">
              <span className="experience-number" aria-hidden="true">0{index + 1}</span>
              <div className="experience-company">
                <h3>{experience.role} — {experience.company}</h3>
                <p>{experience.period} · {experience.location}</p>
              </div>
              <div className="experience-description body-copy">
                <p className="experience-summary">{experience.summary}</p>
                {experience.details.length > 0 ? (
                  <ul className="experience-points">
                    {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="expertise-section" aria-labelledby="expertise-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{home.expertiseKicker}</p>
          <Link className="section-link" href="/tech">{home.expertiseLink} <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <h2 id="expertise-title">{home.expertiseTitle}</h2>
        <div className="expertise-grid">
          {data.expertise.map((item, index) => (
            <article key={item.title} className="expertise-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="philosophy-section" aria-labelledby="philosophy-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{home.philosophyKicker}</p>
          <h2 id="philosophy-title">{home.philosophyTitle}</h2>
        </div>
        <div className="philosophy-list">
          {data.philosophy.map((item, index) => (
            <article key={item.title} className="philosophy-item">
              <span>0{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="exploring-section" aria-labelledby="exploring-title" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{home.exploringKicker}</p>
        </div>
        <h2 id="exploring-title">{profile.exploringTitle}</h2>
        {profile.exploring.map((paragraph) => (
          <p key={paragraph} className="what-is-copy">{paragraph}</p>
        ))}
      </section>

      <section className="cta-section" aria-labelledby="contact-title" data-reveal>
        <div className="cta-grid">
          <a className="cta-card" href={`mailto:${profile.email}`}>
            <FiMail className="cta-icon" aria-hidden="true" />
            <span className="cta-label">{labels.email}</span>
            <span className="cta-sub">{profile.email}</span>
          </a>
          <a className="cta-card" href={profile.phoneHref}>
            <FiPhone className="cta-icon" aria-hidden="true" />
            <span className="cta-label">{labels.call}</span>
            <span className="cta-sub">{profile.phone}</span>
          </a>
          <a className="cta-card" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <FiLinkedin className="cta-icon" aria-hidden="true" />
            <span className="cta-label">{labels.linkedin}</span>
            <span className="cta-sub">{profile.linkedinLabel}</span>
          </a>
          <a className="cta-card" href={profile.github} target="_blank" rel="noopener noreferrer">
            <FiGithub className="cta-icon" aria-hidden="true" />
            <span className="cta-label">{labels.github}</span>
            <span className="cta-sub">{profile.githubLabel}</span>
          </a>
          <a className="cta-card" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FiFileText className="cta-icon" aria-hidden="true" />
            <span className="cta-label">{labels.resume}</span>
            <span className="cta-sub">{labels.resumeDownload}</span>
          </a>
        </div>
        <div className="cta-close">
          <p className="section-kicker">{home.contactKicker}</p>
          <h2 id="contact-title">{profile.contactTitle}</h2>
          {profile.contact.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="button" href={`mailto:${profile.email}`}>{home.contactCta}</a>
        </div>
      </section>
    </>
  );
}
