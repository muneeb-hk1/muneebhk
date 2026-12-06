"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = [{ href: "/", label: "Home" }, { href: "/tech", label: "Skills" }, { href: "/experience", label: "Experience" }, { href: "/projects", label: "Projects" }];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-inner site-container">
        <Link href="/" className="wordmark" aria-label="Muneeb — Home" onClick={() => setOpen(false)}>
          m u n e e b<span className="brand-period">.</span>
        </Link>
        <nav id="main-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="nav-link" aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a className="nav-contact" href="mailto:muneebkhan9569@gmail.com" onClick={() => setOpen(false)}>Let’s talk <FiArrowUpRight aria-hidden="true" /></a>
        </nav>
        <div className="nav-actions"><button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button></div>
      </div>
    </header>
  );
}
