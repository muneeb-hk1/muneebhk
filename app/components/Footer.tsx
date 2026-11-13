import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top"><Link href="/" className="footer-wordmark">Muneeb<span>.</span></Link><a className="footer-email" href="mailto:muneebkhan9569@gmail.com">muneebkhan9569@gmail.com <FiArrowUpRight aria-hidden="true" /></a></div>
        <div className="footer-bottom"><span className="eyebrow">Frontend Software Engineer</span><nav aria-label="Portfolio navigation"><Link href="/">Home</Link><Link href="/tech">Skills</Link><Link href="/experience">Experience</Link><Link href="/projects">Projects</Link><a href="https://wa.me/919569034040" target="_blank" rel="noopener noreferrer">Contact <FiArrowUpRight aria-hidden="true" /></a></nav><a className="back-top" href="#main-content" aria-label="Back to top">↑</a></div>
      </div>
    </footer>
  );
}
