import Link from "next/link";
import { FiArrowUpRight, FiGitPullRequest, FiGlobe, FiLayout } from "react-icons/fi";
import { data } from "../../data";

const icons = {
  editor: FiLayout,
  visa: FiGlobe,
  shipsafer: FiGitPullRequest,
};

type Project = (typeof data.projects)[number];
type Visual = keyof typeof icons;

export function ProjectVisual({ visual }: { visual: string }) {
  const key = (visual in icons ? visual : "shipsafer") as Visual;
  const Icon = icons[key];
  return (
    <div className={`project-visual visual-${key}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="mini-window">
        <div className="window-bar"><span /><span /><span /><i /></div>
        <div className="window-content">
          {key === "editor" ? (
            <>
              <div className="editor-sidebar"><i /><i /><i /><i /></div>
              <div className="editor-page">
                <div className="editor-heading" />
                <div className="editor-line" />
                <div className="editor-line short" />
                <div className="editor-button" />
                <div className="editor-blocks"><i /><i /><i /></div>
              </div>
              <div className="editor-cursor">↖</div>
            </>
          ) : key === "visa" ? (
            <>
              <div className="globe-orbit"><FiGlobe /></div>
              <div className="travel-search"><i /><i /><span>↗</span></div>
              <div className="travel-cards"><i /><i /><i /></div>
            </>
          ) : (
            <div className="shipsafer-report">
              <div className="shipsafer-report-head"><FiGitPullRequest /><strong>Release evidence</strong><span>In development</span></div>
              <p className="shipsafer-report-meta">Change intelligence · Impact · Release risk</p>
              <div className="shipsafer-row pass"><i /><span>GitHub authentication</span><small>In development</small></div>
              <div className="shipsafer-row pass"><i /><span>Repository access</span><small>In development</small></div>
              <div className="shipsafer-row fail"><i /><span>Impact and testing</span><small>Planned</small></div>
            </div>
          )}
        </div>
      </div>
      <div className="project-visual-icon"><Icon /></div>
      <span className="visual-index">{key === "shipsafer" ? "01 / FLAGSHIP" : key === "editor" ? "02 / PROJECT" : "03 / PROJECT"}</span>
    </div>
  );
}

function ProjectLink({ project, className, children, label }: { project: Project; className?: string; children: React.ReactNode; label?: string }) {
  if (project.external) {
    return (
      <a className={className} href={project.href} target="_blank" rel="noopener noreferrer" aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={project.href} aria-label={label}>
      {children}
    </Link>
  );
}

export default function ProjectGrid({ projects = data.projects }: { projects?: Project[] }) {
  return (
    <>
      {projects.map((project) => (
        <article className={`build-card${project.highlight ? " featured-build" : ""}`} key={project.slug} data-reveal>
          <div className="build-card-header">
            <span className="build-source">{project.highlight ? data.labels.flagship : project.category}</span>
            <ProjectLink project={project} className="build-open">
              {project.external ? data.labels.open : data.labels.caseStudy} <FiArrowUpRight aria-hidden="true" />
            </ProjectLink>
          </div>
          <ProjectLink project={project} className="build-visual" label={project.external ? `Visit ${project.title} (opens in a new tab)` : `Read the ${project.title} case study`}>
            <ProjectVisual visual={project.visual} />
          </ProjectLink>
          <div className="build-copy">
            <h3 className="build-title">
              <ProjectLink project={project}>
                {project.title}
                {project.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </ProjectLink>
            </h3>
            <p className="build-summary">{project.summary}</p>
            <div className="build-tags">
              {project.technologies.map((technology) => <span key={technology} className="build-tag">{technology}</span>)}
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
