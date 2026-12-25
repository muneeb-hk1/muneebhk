import Link from "next/link";
import { FiFileText, FiGithub, FiGlobe, FiLinkedin } from "react-icons/fi";
import { SiX } from "react-icons/si";
import { data, selectedWork } from "../../data";

const { profile, shipsafer, labels } = data;

export default function Footer() {
  return (
    <footer className="engineering-footer">
      <div className="engineering-footer-inner">
        <div className="engineering-footer-grid">
          <div className="engineering-footer-column">
            <h2>{labels.portfolio}</h2>
            <Link href="/">{labels.home}</Link>
            <Link href="/#about">{labels.about}</Link>
            <Link href="/experience">{labels.experience}</Link>
            <Link href="/projects">{labels.selectedWork}</Link>
            <Link href="/tech">{labels.expertise}</Link>
          </div>
          <div className="engineering-footer-column">
            <h2>{labels.projects}</h2>
            <Link href={shipsafer.caseStudy}>{shipsafer.title}</Link>
            {selectedWork.map((project) => (
              <a key={project.href} href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a>
            ))}
          </div>
          <div className="engineering-footer-column footer-contact-column">
            <h2>{labels.contact}</h2>
            <a href={`mailto:${profile.email}`}>{labels.emailMe}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <span>{profile.experience}</span>
            <h2 className="footer-secondary-heading">{labels.follow}</h2>
            <div className="engineering-footer-socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href={profile.x} target="_blank" rel="noopener noreferrer" aria-label="X"><SiX /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            </div>
          </div>
          <div className="engineering-footer-utilities">
            <div className="footer-location-card">
              <FiGlobe aria-hidden="true" />
              <div>
                <span>{profile.location}</span>
                <small>{profile.role}</small>
              </div>
            </div>
            <a className="footer-document-card" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
              <span className="footer-document-icon"><FiFileText aria-hidden="true" /><small>PDF</small></span>
              <span>{labels.resumeView}</span>
            </a>
          </div>
        </div>
        <div className="engineering-footer-brand"><Link href="/" aria-label={`${profile.shortName} home`}>{profile.shortName}</Link></div>
        <div className="engineering-footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="#main-content">{labels.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
