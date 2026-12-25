"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";
import { data } from "../../data";

function isCurrent(pathname: string, href: string) {
  if (href.includes("#") || href === "/") return pathname === href;
  if (href === "/projects") return pathname === "/projects";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link href="/" className="wordmark" aria-label={`${data.profile.shortName} — Home`} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">m</span>
          {data.profile.shortName}
        </Link>
        <nav id="main-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {data.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a className="nav-contact" href={`mailto:${data.profile.email}`} onClick={() => setOpen(false)}>
            {data.labels.talk} <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
