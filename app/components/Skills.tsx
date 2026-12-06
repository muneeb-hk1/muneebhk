import { skillGroups } from "../data/skills";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section className="inner-page" aria-labelledby="skills-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> Tools I work with</p>
        <h1 id="skills-title" className="page-title">Skills<span className="accent-period">.</span></h1>
        <p className="body-copy">The stack I use to build, refine, and ship web experiences.</p>
        <span className="page-index" aria-hidden="true">01 / TOOLKIT</span>
      </div>
      <div className={styles.grid}>
        {skillGroups.map((group, index) => (
          <section key={group.title} className={styles.card} aria-labelledby={`skill-group-${index}`} data-reveal>
            <div className={styles.heading}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2 id={`skill-group-${index}`} className={styles.title}>{group.title}</h2>
            </div>
            <ul className={styles.skills}>
              {group.skills.map(({ name, icon: Icon }) => (
                <li key={name} className={styles.skill}>
                  <span className={styles.icon}><Icon aria-hidden="true" /></span>
                  <span className={styles.name}>{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
