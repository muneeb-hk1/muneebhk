
const expData = [
    {
        company: "CSS Founder",
        role: "Frontend Software Engineer",
        summary: "Website builder with 20+ reusable sections, drag-and-drop editing, and synchronized live previews.",
        period: "June 2024 - Present",
        des1: `Developed a <b>template-based website builder</b> with <b>20+</b> reusable page sections, allowing users to edit content and
restructure pages through drag and drop. Built the state management and component rendering flow to keep the
editor and website preview synchronized as users modify section content, visibility, and order.
`,
        des2: `Handled <b>project requirements directly</b> with team members and clients, turning functional specifications into clean,
working frontend code that <b>matched expected features.</b>`
    }, {
        company: "Get Web India",
        role: "Frontend UI Developer",
        summary: "Responsive Figma-to-code interfaces, reusable UI components, and cross-browser improvements.",
        period: "Jan 2023 - Apr 2024",
        des1: `<b>Converted Figma designs</b> into responsive, pixel-perfect interfaces while ensuring cross-browser compatibility
and consistent user experience.
`,
        des2: `Built modular <b>UI components</b> used across multiple client websites to speed up development time. Fixed layout
bugs and <b>cross-browser styling issues</b> across Chrome, Firefox, and Safari.
`
    }
]

export default function Experience() {
    return (
        <section className="inner-page" aria-labelledby="experience-title">
            <div className="page-heading">
                <p className="eyebrow"><span className="status-dot" /> Where I’ve worked</p>
                <h1 id="experience-title" className="page-title">Experience<span className="accent-period">.</span></h1>
                <span className="page-index" aria-hidden="true">02 / JOURNEY</span>
            </div>
            <div className="experience-page-highlight">
                <div className="experience-metric"><strong>3<span>+</span></strong><span>years of<br />experience</span></div>
                <p>Frontend Software Engineer</p>
            </div>
            <div className="experience-list">
                {expData.map((exp, index) => (
                    <article key={exp.company} className="experience-row" data-reveal>
                        <span className="experience-number" aria-hidden="true">0{index + 1}</span>
                        <div className="experience-company">
                            <h2>{exp.company}</h2>
                            <h3 className="career-role">{exp.role}</h3>
                            <p>{index === 0 && <span className="status-dot" />}{exp.period}</p>
                        </div>
                        <div className="experience-description body-copy">
                            <p className="experience-summary">{exp.summary}</p>
                            <details className="experience-details">
                                <summary>Role details <span aria-hidden="true">+</span></summary>
                                <div>
                                    <p dangerouslySetInnerHTML={{ __html: exp.des1 }} />
                                    <p dangerouslySetInnerHTML={{ __html: exp.des2 }} />
                                </div>
                            </details>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
