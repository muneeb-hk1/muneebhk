import Link from "next/link";
import { experienceData, resume } from "../data/resume";

export default function ExperienceOverview() {
  return (
    <section className="experience-overview" aria-labelledby="experience-overview-title" data-reveal>
      <div className="experience-overview-heading"><p className="section-label">Experience</p><div className="experience-metric resume-experience-metric"><strong>{resume.experience}</strong></div><h2 id="experience-overview-title">{resume.role}</h2><Link href="/experience" className="text-link">View experience</Link></div>
      <div className="career-preview">{experienceData.map((experience) => <article key={experience.company}><div className="career-preview-top"><span className="eyebrow">{experience.period}</span>{experience.current && <span className="career-current"><span className="status-dot" />Current</span>}</div><h3>{experience.company}</h3><p className="career-role">{experience.role}</p><p className="body-copy">{experience.summary}</p></article>)}</div>
    </section>
  );
}
