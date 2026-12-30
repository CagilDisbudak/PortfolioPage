import RetryDemo from './RetryDemo';
import { email, github, internships, jobs, linkedin, moreProjects, projects, skills } from './content';

const cv = `${import.meta.env.BASE_URL}Cagil-Disbudak-Resume.pdf`;

export default function Site() {
  return (
    <>
      <a className="skip" href="#work">Skip to work experience</a>

      <header className="top wrap">
        <nav aria-label="Page sections">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div className="hero wrap">
          <div className="intro">
            <h1>Çağıl Dişbudak</h1>
            <p className="role">Software engineer for backend, full stack and AI</p>
            <p className="lead">
              I build backends in Python, Java and Go, the React and Vue.js screens on top of them, and AI agents that
              wait for a person before they change anything. 4+ years in production, now on an EV charging platform.
              Based in Ankara, Türkiye.
            </p>
            <div className="actions">
              <a className="button" href={cv} target="_blank" rel="noopener">Open my CV (PDF)</a>
              <a href={`mailto:${email}`}>Email me</a>
              <a href={github}>GitHub</a>
              <a href={linkedin}>LinkedIn</a>
            </div>
          </div>
          <RetryDemo />
        </div>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="wrap">Work</h2>
          <div className="bands">
            {jobs.map((j) => (
              <article key={j.company} className="band">
                <div className="wrap job">
                  <p className="period">{j.period}</p>
                  <div>
                    <h3>{j.company}</h3>
                    <p className="job-role">{j.role}</p>
                    <p>{j.summary}</p>
                  </div>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
            {internships.map((j) => (
              <article key={j.company} className="band is-short">
                <div className="wrap job">
                  <p className="period">{j.period}</p>
                  <h3>{j.company}</h3>
                  <p>{j.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          {projects.map((p) => (
            <article key={p.name} className="project">
              <div>
                <h3>{p.name}</h3>
                <p className="what">{p.what}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="tech">{p.tech}</p>
                <a href={p.href}>{p.name} on GitHub</a>
              </div>
              <img src={p.image} alt={p.alt} width={p.size[0]} height={p.size[1]} loading="lazy" />
            </article>
          ))}
        </section>

        <section aria-labelledby="more-title">
          <h2 id="more-title" className="wrap is-minor">More projects</h2>
          <ul className="bands">
            {moreProjects.map((p) => (
              <li key={p.name} className="band is-short">
                <div className="wrap more">
                  <h3>{p.name}</h3>
                  <div>
                    <p>{p.text}</p>
                    <p className="tech">{p.tech}</p>
                  </div>
                  <p className="more-links">
                    {p.live && <a href={p.live}>{p.liveLabel}</a>}
                    <a href={p.code} aria-label={`${p.name} code on GitHub`}>Code</a>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap facts" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <dl>
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <h2>Education and languages</h2>
          <dl>
            <div><dt>Degree</dt><dd>B.Sc. in Computer Engineering, Çankaya University, 2017 to 2022</dd></div>
            <div><dt>Languages</dt><dd>Turkish (native), English (C1), German (A1)</dd></div>
          </dl>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Contact</h2>
          <a className="big-mail" href={`mailto:${email}`}>{email}</a>
          <p className="actions">
            <a href={cv} target="_blank" rel="noopener">Open my CV (PDF)</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
