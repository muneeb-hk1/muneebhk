import Link from "next/link";
import { FiFileText, FiGlobe, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiX } from "react-icons/si";
import { resume } from "../data/resume";
import { projectData } from "../data/projects";

export default function Footer() {
  return (
    <footer className="engineering-footer">
      <div className="engineering-footer-inner">
        <div className="engineering-footer-grid">
          <div className="engineering-footer-column"><h2>PORTFOLIO</h2><Link href="/">Home</Link><Link href="/#about">About</Link><Link href="/experience">Experience</Link><Link href="/projects">Selected work</Link><Link href="/tech">Skills & tools</Link>
          {/* <a href={resume.url} target="_blank" rel="noopener noreferrer">Résumé</a> */}
          </div>
          <div className="engineering-footer-column"><h2>PROJECTS</h2>{projectData.map(project => <a key={project.link} href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a>)}</div>
          
          <div className="engineering-footer-column footer-contact-column"><h2>CONTACT</h2><a href="mailto:muneebkhan9569@gmail.com">Email me</a><a href="tel:+919569034040">{resume.phone}</a><span>{resume.experience}</span><h2 className="footer-secondary-heading">FOLLOW ME</h2><div className="engineering-footer-socials"><a href="https://github.com/muneeb-hk1" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a><a href="https://x.com/muneeb_hk" target="_blank" rel="noopener noreferrer" aria-label="X"><SiX /></a><a href="https://www.linkedin.com/in/muneebhk/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a></div></div>
          <div className="engineering-footer-utilities"><div className="footer-location-card"><FiGlobe aria-hidden="true" /><div><span>Noida, India</span><small>Software Engineer</small></div></div><a className="footer-document-card" href={resume.url} target="_blank" rel="noopener noreferrer"><span className="footer-document-icon"><FiFileText aria-hidden="true" /><small>PDF</small></span><span>View my résumé</span></a></div>
        </div>
        <div className="engineering-footer-brand"><Link href="/" aria-label="Muneeb home">m u n e e b.</Link></div>
        <div className="engineering-footer-bottom"><p>© {new Date().getFullYear()} {resume.name}</p><a href="mailto:muneebkhan9569@gmail.com">{resume.email}</a><a href="#main-content">Back to top</a></div>
      </div>
    </footer>
  );
}
