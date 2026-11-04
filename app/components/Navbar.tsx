import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { container, interactive, muted } from "../lib/styles";

export default function Navbar() {
  return (
    <header className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 min-[801px]:min-h-16 ${container}`}>
      <Link href="/" className={`inline-flex min-h-11 items-center gap-[11px] text-sm font-normal tracking-[2.5px] uppercase min-[701px]:text-base min-[701px]:tracking-[3px] ${interactive}`} aria-label="Muneeb — Home">
        <span className="size-[7px] rounded-full bg-[#737580] [html[data-theme=dark]_&]:bg-[#94949f]" aria-hidden="true" />Muneeb
      </Link>
      <nav className={`order-3 flex w-full flex-wrap gap-x-7 gap-y-1 text-sm leading-[22px] min-[801px]:order-none min-[801px]:ml-auto min-[801px]:w-auto ${muted}`} aria-label="Main navigation">
        <Link className={`inline-flex min-h-11 items-center ${interactive}`} href="/">Home</Link>
        <Link className={`inline-flex min-h-11 items-center ${interactive}`} href="/tech">Skills</Link>
        <Link className={`inline-flex min-h-11 items-center ${interactive}`} href="/experience">Experience</Link>
        <Link className={`inline-flex min-h-11 items-center ${interactive}`} href="/projects">Projects</Link>
        <a className={`inline-flex min-h-11 items-center gap-1 ${interactive}`} href="https://wa.me/919569034040" target="_blank" rel="noopener noreferrer">Contact <span aria-hidden="true">↗</span></a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
