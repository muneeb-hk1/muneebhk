import ProjectGrid from "../components/ProjectGrid";

export default function Projects() {
  return (
    <section className="inner-page" aria-labelledby="projects-title">
      <div className="page-heading"><p className="eyebrow"><span className="status-dot" /> Selected work</p><h1 id="projects-title" className="page-title">Projects<span className="accent-period">.</span></h1><span className="page-index" aria-hidden="true">03 / WORK</span></div>
      <ProjectGrid />
    </section>
  );
}
