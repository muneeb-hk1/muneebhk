"use client";

import { useState, type CSSProperties } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { skillGroups } from "../data/skills";
import styles from "./SkillsSlider.module.css";

const skills = skillGroups.flatMap((group) => group.skills);
const firstNames = ["React.js", "Next.js", "TypeScript"];
const secondNames = ["JavaScript (ES6+)", "Tailwind CSS", "Figma"];
const remaining = skills.filter(({ name }) => ![...firstNames, ...secondNames].includes(name));
const midpoint = Math.ceil(remaining.length / 2);
const findSkills = (names: string[]) => names.flatMap((name) => skills.filter((skill) => skill.name === name));
const rows = [
  [...findSkills(firstNames), ...remaining.slice(0, midpoint)],
  [...findSkills(secondNames), ...remaining.slice(midpoint)],
];

export default function SkillsSlider() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`${styles.slider} ${paused ? styles.paused : ""}`} role="region" aria-label="All technical skills">
      <div className={styles.rows}>
        {rows.map((row, rowIndex) => (
          <div className={styles.viewport} key={rowIndex}>
            <div className={`${styles.track} ${rowIndex === 0 ? styles.moveRight : styles.moveLeft}`} style={{ "--duration": `${row.length * 4}s` } as CSSProperties}>
              {[0, 1].map((copy) => (
                <ul className={styles.group} key={copy} aria-label={copy === 0 ? `Skills row ${rowIndex + 1}` : undefined} aria-hidden={copy === 1 ? true : undefined}>
                  {row.map(({ name, icon: Icon }) => (
                    <li className={styles.card} key={name} data-skill={name}>
                      <Icon aria-hidden="true" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className={styles.control} type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>
        {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        {paused ? "Resume animation" : "Pause animation"}
      </button>
    </div>
  );
}
