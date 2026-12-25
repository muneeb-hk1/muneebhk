import type { Metadata } from "next";
import { data } from "../../data";

const page = data.pages.experience;
const { profile } = data;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: profile.summary,
};

export default function Experience() {
  return (
    <section className="inner-page" aria-labelledby="experience-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> {page.kicker}</p>
        <h1 id="experience-title" className="page-title">{page.title}<span className="accent-period">.</span></h1>
        <p className="body-copy">{profile.summary}</p>
        <span className="page-index" aria-hidden="true">{page.index}</span>
      </div>
      <div className="experience-page-highlight">
        <div className="experience-metric resume-experience-metric"><strong>{profile.experienceShort}</strong></div>
        <p>{profile.role}</p>
      </div>
      <div className="experience-list">
        {data.experience.map((experience, index) => (
          <article key={experience.company} className="experience-row" data-reveal>
            <span className="experience-number" aria-hidden="true">0{index + 1}</span>
            <div className="experience-company">
              <h2>{experience.company}</h2>
              <h3 className="career-role">{experience.role}</h3>
              <p>{experience.current && <span className="status-dot" />}{experience.period}</p>
              {experience.location && <p>{experience.location}</p>}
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
  );
}
