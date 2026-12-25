import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { ProjectVisual } from "../../components/ProjectGrid";
import { data } from "../../../data";

const page = data.pages.shipsafer;
const { shipsafer } = data;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function ShipSaferCaseStudy() {
  return (
    <article className="inner-page case-study-page" aria-labelledby="shipsafer-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> {shipsafer.flagship}</p>
        <p className="hero-role">{shipsafer.status}</p>
        <h1 id="shipsafer-title" className="page-title">{shipsafer.title}<span className="accent-period">.</span></h1>
        <p className="case-page-subtitle">{shipsafer.subtitle}</p>
        <p className="body-copy">{shipsafer.headline}</p>
        <span className="page-index" aria-hidden="true">{page.index}</span>
      </div>

      <div className="case-page-hero">
        <div>
          <p className="what-is-statement flagship-tagline">{shipsafer.tagline}</p>
          <p className="what-is-copy">{shipsafer.intro}</p>
          <p className="what-is-copy">{shipsafer.complement}</p>
          <div className="build-tags">
            {shipsafer.tags.map((tag) => <span key={tag} className="build-tag">{tag}</span>)}
          </div>
          <div className="hero-actions flagship-actions">
            <a className="button" href={shipsafer.live} target="_blank" rel="noopener noreferrer">
              {page.liveCta} <FiArrowUpRight aria-hidden="true" />
            </a>
            <Link className="button button-outline" href="/projects">{page.projectsCta}</Link>
          </div>
        </div>
        <ProjectVisual visual="shipsafer" />
      </div>

      <section className="case-page-section" aria-labelledby="focus-title">
        <p className="section-kicker">{page.focusKicker}</p>
        <h2 id="focus-title">{page.focusTitle}</h2>
        <div className="focus-list">
          {shipsafer.focus.map((item) => (
            <article key={item.title} className="focus-item">
              <div className="focus-item-head">
                <h3>{item.title}</h3>
                <span className={`status-pill${item.status === "In development" ? " is-active" : ""}`}>{item.status}</span>
              </div>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section" aria-labelledby="progress-title">
        <p className="section-kicker">{page.progressKicker}</p>
        <h2 id="progress-title">{page.progressTitle}</h2>
        <p className="what-is-copy">{shipsafer.currentDevelopment}</p>
      </section>

      <section className="case-page-section" aria-labelledby="architecture-title">
        <p className="section-kicker">{page.architectureKicker}</p>
        <h2 id="architecture-title">{page.architectureTitle}</h2>
        <div className="architecture-grid">
          {shipsafer.architecture.map((item, index) => (
            <article key={item.title} className="architecture-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className="concept-list" aria-label="Engineering concepts">
          {shipsafer.concepts.map((concept) => <span key={concept} className="build-tag">{concept}</span>)}
        </div>
      </section>

      <section className="case-page-section" aria-labelledby="challenges-title">
        <p className="section-kicker">{page.challengesKicker}</p>
        <h2 id="challenges-title">{page.challengesTitle}</h2>
        <ul className="challenge-list">
          {shipsafer.challenges.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="case-page-section" aria-labelledby="roadmap-title">
        <p className="section-kicker">{page.roadmapKicker}</p>
        <h2 id="roadmap-title">{page.roadmapTitle}</h2>
        <div className="roadmap-list">
          {shipsafer.roadmap.map((item) => (
            <article key={item.phase} className="roadmap-item">
              <span>{item.phase}</span>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section" aria-labelledby="vision-title">
        <p className="section-kicker">{page.visionKicker}</p>
        <h2 id="vision-title">{page.visionTitle}</h2>
        <p className="what-is-copy">{shipsafer.vision}</p>
      </section>
    </article>
  );
}
