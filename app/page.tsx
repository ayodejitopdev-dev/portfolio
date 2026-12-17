import CopyEmail from "@/components/CopyEmail";
import Review from "@/components/Review";
import { education, links, person, roles, skills, type Role } from "@/lib/content";

const FIRST_YEAR = 2016;
const now = new Date();
const LAST_YEAR = now.getFullYear() + 1;
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR }, (_, i) => FIRST_YEAR + i);
const monthName = (m: number) =>
  new Date(2000, m - 1, 1).toLocaleString("en-US", { month: "short" });

function span({ start, end }: Role) {
  const last = end ?? [now.getFullYear(), now.getMonth() + 1];
  const scale = 100 / (LAST_YEAR - FIRST_YEAR);
  const from = start[0] - FIRST_YEAR + (start[1] - 1) / 12;
  const to = last[0] - FIRST_YEAR + last[1] / 12;
  return { left: `${from * scale}%`, width: `${(to - from) * scale}%` };
}

function dates({ start, end }: Role) {
  const format = ([y, m]: [number, number]) => `${monthName(m)} ${y}`;
  return `${format(start)} to ${end ? format(end) : "present"}`;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hero">
        <span className="brace" aria-hidden="true">{"{"}</span>
        <header className="wrap nav">
          <a className="name" href="#main">{person.name}</a>
          <nav aria-label="Main">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main id="main" className="wrap hero-grid">
          <div className="intro">
            <h1>I build <span className="keep">full-stack</span> software and review the code AI writes.</h1>
            <p>
              I’m Ayodeji, a senior software engineer in {person.location}. I work mainly in
              Python, Django and FastAPI, with React, Next.js and TypeScript on the front end.
            </p>
            <div className="actions">
              <a className="btn" href={`mailto:${person.email}`}>Email me</a>
              <a className="btn ghost" href="#experience">See my experience</a>
            </div>
          </div>
          <Review />
        </main>
      </div>

      <section id="experience" className="wrap section">
        <h2>Experience</h2>
        <div className="timeline">
          {roles.map((role) => (
            <a className="track" href={`#${role.id}`} key={role.id}>
              <span className="track-name">{role.company}</span>
              <span className="rail">
                <span className={role.end ? "bar" : "bar current"} style={span(role)} />
              </span>
            </a>
          ))}
          <div className="track axis" aria-hidden="true">
            <span />
            <span className="years">
              {years.map((y) => <span key={y}>{y}</span>)}
            </span>
          </div>
        </div>

        {roles.map((role) => (
          <article className="role" id={role.id} key={role.id}>
            <div>
              <h3>{role.company}</h3>
              <p className="job">{role.title}</p>
              <p className="dates">{dates(role)}</p>
            </div>
            <div>
              <p className="summary">{role.summary}</p>
              <ul className="points">
                {role.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="stack">{role.stack.join(", ")}</p>
            </div>
          </article>
        ))}
      </section>

      <section id="skills" className="skills">
        <div className="wrap section">
          <h2>Skills</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="education">
            <h3>Education</h3>
            <p>
              <strong>{education.degree}</strong>
              <br />
              {education.school}, {education.years}
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="contact">
        <div className="wrap section">
          <h2>Have a role or project in mind?</h2>
          <a className="email" href={`mailto:${person.email}`}>{person.email}</a>
          <div className="actions">
            <CopyEmail email={person.email} />
            {links.map((l) => (
              <a className="btn ghost" key={l.label} href={l.url} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
          <p className="small">{person.name}, {person.location}</p>
        </div>
      </footer>
    </>
  );
}
