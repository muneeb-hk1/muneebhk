import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ExperienceOverview() {
  return (
    <section className="experience-overview" aria-labelledby="experience-overview-title" data-reveal>
      <div className="experience-overview-heading">
        <p className="section-label">Experience</p>
        <div className="experience-metric"><strong>3<span>+</span></strong><span>years of<br />experience</span></div>
        <h2 id="experience-overview-title">Frontend<br />Software Engineer<span className="accent-period">.</span></h2>
        <Link href="/experience" className="text-link">View experience <FiArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="career-preview">
        <article>
          <div className="career-preview-top"><span className="eyebrow">June 2024 – Present</span><span className="career-current"><span className="status-dot" />Current</span></div>
          <h3>CSS Founder</h3>
          <p className="career-role">Frontend Software Engineer</p>
          <p className="body-copy">Website builder with 20+ reusable sections, drag-and-drop editing, and synchronized live previews.</p>
        </article>
        <article>
          <div className="career-preview-top"><span className="eyebrow">Jan 2023 – Apr 2024</span></div>
          <h3>Get Web India</h3>
          <p className="career-role">Frontend UI Developer</p>
          <p className="body-copy">Responsive Figma-to-code interfaces, reusable UI components, and cross-browser improvements.</p>
        </article>
      </div>
    </section>
  );
}
