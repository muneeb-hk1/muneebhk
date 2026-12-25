import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ProjectGrid from "../components/ProjectGrid";
import SelectedWork from "../components/SelectedWork";
import { data } from "../../data";

const page = data.pages.projects;
const { shipsafer } = data;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function Projects() {
  return (
    <section className="inner-page" aria-labelledby="projects-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> {page.kicker}</p>
        <h1 id="projects-title" className="page-title">{page.title}<span className="accent-period">.</span></h1>
        <p className="body-copy">{page.copy}</p>
        <span className="page-index" aria-hidden="true">{page.index}</span>
      </div>
      <div className="projects-flagship">
        <p className="section-kicker">{shipsafer.flagship}</p>
        <h2>{shipsafer.title}</h2>
        <p className="hero-role">{shipsafer.status}</p>
        <p className="body-copy">{shipsafer.summary}</p>
        <Link className="section-link" href={shipsafer.caseStudy}>{page.caseStudyLink} <FiArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="projects-page-grid">
        <ProjectGrid />
      </div>
      <div className="projects-case-wrap">
        <SelectedWork />
      </div>
    </section>
  );
}
