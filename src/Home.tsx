import RetryDemo from './RetryDemo';
import { base, cv, Picture, Shell } from './Shell';
import { cases } from './cases';
import { email, github, internships, jobs, linkedin, moreProjects, skills } from './content';

export default function Home() {
  return (
    <Shell home>
      <div className="hero wrap">
        <h1>Backends that stay correct when things go wrong</h1>
        <div className="hero-text">
          <p className="lead">
            I’m Çağıl Dişbudak, a software engineer in Ankara. I build backends in Python, Java and Go, the React and
            Vue.js screens on top of them, and AI agents that ask a person before they change anything. I have 4+ years
            in production and now work on an EV charging platform.
          </p>
          <div className="actions">
            <a className="button" href={cv} target="_blank" rel="noopener">Open my CV (PDF)</a>
            <a href={`mailto:${email}`}>Email me</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>

      <RetryDemo />

      <section id="work" className="section" aria-labelledby="work-title">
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
                  <p className="tech">{j.tech}</p>
                </div>
                <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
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

      <section id="projects" className="section wrap" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        {cases.map((c) => (
          <article key={c.slug} className="project">
            <div>
              <h3>{c.name}</h3>
              <p className="what">{c.what}</p>
              <ul className="points">{c.highlights.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="tech">{c.tech}</p>
              <p className="links">
                <a className="button" href={`${base}projects/${c.slug}/`}>How it works<span className="sr"> ({c.name})</span></a>
                <a href={c.code}>Code<span className="sr"> for {c.name}</span></a>
              </p>
            </div>
            <Picture shot={c.cover} sizes="(max-width: 900px) 92vw, 720px" />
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
                <p className="links">
                  {p.live && <a href={p.live}>{p.liveLabel}</a>}
                  <a href={p.code}>Code<span className="sr"> for {p.name}</span></a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className="section wrap split" aria-label="Skills, education and languages">
        <h2>Skills</h2>
        <dl className="facts">
          {skills.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <h2>Education and languages</h2>
        <dl className="facts">
          <div><dt>Degree</dt><dd>B.Sc. in Computer Engineering, Çankaya University, 2017 to 2022</dd></div>
          <div><dt>Languages</dt><dd>Turkish (native), English (C1), German (A1)</dd></div>
        </dl>
      </section>
    </Shell>
  );
}
