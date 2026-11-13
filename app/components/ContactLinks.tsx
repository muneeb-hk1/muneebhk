import { FiMail, FiLinkedin, FiTwitter, FiBookOpen, FiArrowUpRight } from "react-icons/fi";

export default function ContactLinks() {
  return (
    <div className="contact-links">
      <a className="email-link" href="mailto:muneebkhan9569@gmail.com"><FiMail aria-hidden="true" /><span>muneebkhan9569@gmail.com</span><FiArrowUpRight aria-hidden="true" /></a>
      <div className="social-links">
        <a href="https://www.linkedin.com/in/muneebhk/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin aria-hidden="true" /></a>
        <a href="https://x.com/muneeb_hk" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><FiTwitter aria-hidden="true" /></a>
        <a href="https://muneeb-hk1.github.io/resume/muneeb_sde_resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Resume"><FiBookOpen aria-hidden="true" /></a>
      </div>
    </div>
  );
}
