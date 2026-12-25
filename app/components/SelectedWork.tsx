import { FiArrowUpRight } from "react-icons/fi";
import { data, selectedWork } from "../../data";

export default function SelectedWork() {
  return (
    <div className="case-studies">
      {selectedWork.map((project, index) => (
        <article key={project.slug} className="case-study" data-reveal>
          <div className="case-study-head">
            <p className="section-kicker">{`0${index + 1} / ${project.category}`}</p>
            <h3>
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.title}
                <FiArrowUpRight aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h3>
            <p className="case-study-link">{project.kicker}</p>
          </div>
          <p className="case-study-lead">{project.detail}</p>
          {project.metrics && project.metrics.length > 0 ? (
            <div className="case-metrics">
              {project.metrics.map((metric) => (
                <p key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></p>
              ))}
            </div>
          ) : null}
          <div className="case-study-body">
            <div>
              <h4>{data.labels.contributions}</h4>
              <ul>{project.contributions?.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h4>{data.labels.focus}</h4>
              <p>{project.engineeringFocus}</p>
            </div>
            <div>
              <h4>{data.labels.stack}</h4>
              <div className="build-tags">
                {project.technologies.map((technology) => <span key={technology} className="build-tag">{technology}</span>)}
              </div>
              <a className="section-link case-cta" href={project.href} target="_blank" rel="noopener noreferrer">
                {project.cta} <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
