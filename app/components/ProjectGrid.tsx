import { FiArrowUpRight, FiGlobe, FiLayout, FiBarChart2, FiGitPullRequest } from "react-icons/fi";
import { projectData } from "../data/projects";

const icons = [FiLayout, FiGlobe, FiGitPullRequest, FiBarChart2];

export function ProjectVisual({ index }: { index: number }) {
  const Icon = icons[index] ?? FiLayout;
  if (index === 2) {
    return (
      <div className="project-visual visual-2 shipsafer-visual" aria-hidden="true">
        <div className="visual-grid" />
        <div className="mini-window"><div className="window-bar"><span /><span /><span /><i /></div><div className="ship-workspace"><div className="ship-workspace-title"><FiGitPullRequest /><strong>ShipSafer</strong><span>workspace</span></div><div className="ship-metrics"><div><span>Repositories</span><strong>06</strong></div><div><span>Open pull requests</span><strong>12</strong></div></div><div className="ship-repo"><FiGlobe /><span>storefront</span><small>TypeScript</small></div><div className="ship-pr"><FiGitPullRequest /><span>Improve checkout</span><small>Open</small></div><div className="ship-pr"><FiGitPullRequest /><span>Fix mobile navigation</span><small>Open</small></div><div className="ship-pr"><FiGitPullRequest /><span>Update account settings</span><small>Open</small></div></div></div>
        <div className="project-visual-icon"><Icon /></div>
      </div>
    );
  }
  return (
    <div className={`project-visual visual-${index}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="mini-window"><div className="window-bar"><span /><span /><span /><i /></div><div className="window-content">
        {index === 0 ? <><div className="editor-sidebar"><i /><i /><i /><i /></div><div className="editor-page"><div className="editor-heading" /><div className="editor-line" /><div className="editor-line short" /><div className="editor-button" /><div className="editor-blocks"><i /><i /><i /></div></div><div className="editor-cursor">↖</div></> : index === 1 ? <><div className="globe-orbit"><FiGlobe /></div><div className="travel-search"><i /><i /><span>↗</span></div><div className="travel-cards"><i /><i /><i /></div></> : <><div className="dashboard-sidebar"><i /><i /><i /></div><div className="dashboard-main"><div className="dashboard-stats"><i /><i /><i /></div><div className="chart-bars">{[40, 65, 45, 80, 60, 95, 75, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><div className="dashboard-records"><i /><i /></div></div></>}
      </div></div>
      <div className="project-visual-icon"><Icon /></div>
      <span className="visual-index">0{index + 1} / PROJECT</span>
    </div>
  );
}

export default function ProjectGrid({ limit }: { limit?: number }) {
  return (
    <div className="project-grid">
      {projectData.slice(0, limit).map((project, index) => (
        <article className={`project-card${project.featured ? " featured-project" : ""}`} key={project.link} data-reveal>
          <a className="project-image-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`}><ProjectVisual index={index} /><span className="project-visit"><FiArrowUpRight aria-hidden="true" /></span></a>
          <div className="project-detail">
            {project.featured && <div className="featured-project-labels"><span className="eyebrow">Featured project</span><span className="project-current"><span className="status-dot" />Currently working on</span></div>}
            <p className="eyebrow"><span>0{index + 1}</span>{project.category}</p>
            <h3><a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}<FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></h3>
            <p className="body-copy">{project.des1}</p>
            <ul className="project-capabilities" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            {project.featured && <>
              <ul className="project-capabilities" aria-label="Lestow project highlights"><li>Content editing</li><li>Live preview</li><li>Custom-domain publishing</li></ul>
              <a className="button featured-project-cta" href={project.link} target="_blank" rel="noopener noreferrer">Explore Lestow.com <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            </>}
          </div>
        </article>
      ))}
    </div>
  );
}
