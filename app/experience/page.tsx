import { experienceData, resume } from "../data/resume";

export default function Experience() {
  return (
    <section className="inner-page" aria-labelledby="experience-title">
      <div className="page-heading"><p className="eyebrow"><span className="status-dot" /> Where I’ve worked</p><h1 id="experience-title" className="page-title">Experience<span className="accent-period">.</span></h1><span className="page-index" aria-hidden="true">02 / JOURNEY</span></div>
      <div className="experience-page-highlight"><div className="experience-metric resume-experience-metric"><strong>{resume.experience}</strong></div><p>{resume.role}</p></div>
      <div className="experience-list">{experienceData.map((experience, index) => (
        <article key={experience.company} className="experience-row" data-reveal>
          <span className="experience-number" aria-hidden="true">0{index + 1}</span>
          <div className="experience-company"><h2>{experience.company}</h2><h3 className="career-role">{experience.role}</h3><p>{experience.current && <span className="status-dot" />}{experience.period}</p>{experience.location && <p>{experience.location}</p>}</div>
          <div className="experience-description body-copy"><p className="experience-summary">{experience.summary}</p><details className="experience-details"><summary>Role details <span aria-hidden="true">+</span></summary><div>{experience.details.map((detail) => <p key={detail}>{detail}</p>)}</div></details></div>
        </article>
      ))}</div>
      <aside className="resume-achievement" aria-labelledby="achievement-title"><span className="card-kicker">RECOGNITION</span><h2 id="achievement-title">Best Performer of the Month</h2><p>{resume.achievement}</p></aside>
    </section>
  );
}
