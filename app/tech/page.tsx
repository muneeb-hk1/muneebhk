import type { Metadata } from "next";
import { data } from "../../data";

const page = data.pages.tech;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function Tech() {
  return (
    <section className="inner-page" aria-labelledby="skills-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="status-dot" /> {page.kicker}</p>
        <h1 id="skills-title" className="page-title">{page.title}<span className="accent-period">.</span></h1>
        <p className="body-copy">{page.copy}</p>
        <span className="page-index" aria-hidden="true">{page.index}</span>
      </div>
      <div className="expertise-grid">
        {data.expertise.map((item, index) => (
          <article key={item.title} className="expertise-card" data-reveal>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
      <div className="stack-table-wrap" data-reveal>
        <p className="section-kicker">{page.stackKicker}</p>
        <h2 className="stack-table-title">{page.stackTitle}</h2>
        <table className="stack-table">
          <thead>
            <tr>
              <th scope="col">{page.domainLabel}</th>
              <th scope="col">{page.technologiesLabel}</th>
            </tr>
          </thead>
          <tbody>
            {data.technicalStack.map((row) => (
              <tr key={row.domain}>
                <th scope="row">{row.domain}</th>
                <td>{row.technologies}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
