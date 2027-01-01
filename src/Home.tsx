import Timeline from './Timeline';
import { base, CvLink, Picture, Shell } from './Shell';
import { cases, type Case } from './cases';
import { email, github, internships, jobs, linkedin, moreProjects, skills } from './content';

const [finflow, agentops, nexus, news] = cases;

function Project({ item, wide }: { item: Case; wide?: boolean }) {
  return (
    <article className={wide ? 'project is-wide' : 'project'}>
      <div className="project-text">
        <h3>{item.name}</h3>
        <p className="what">{item.what}</p>
        <ul className="points">{item.highlights.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="links">
          <a className="button" href={`${base}projects/${item.slug}/`}>How it works<span className="sr"> ({item.name})</span></a>
          {item.live && <a href={item.live}>Open the site<span className="sr"> ({item.name})</span></a>}
          <a href={item.code}>Code<span className="sr"> for {item.name}</span></a>
        </p>
      </div>
      <div className="project-shot">
        <Picture shot={item.cover} sizes={wide ? '(max-width: 900px) 92vw, 760px' : '(max-width: 900px) 92vw, 560px'} />
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <Shell home>
      <div className="hero">
        <div className="wrap">
          <h1>Çağıl Dişbudak</h1>
          <div className="hero-grid">
            <div>
              <p className="role">Software engineer</p>
              <p className="lead">
                I build backends in Python, Java and Go, the React and Vue.js interfaces on top of them, and AI agents
                that ask a person before they act.
              </p>
              <p className="links">
                <CvLink />
                <a href={`mailto:${email}`}>Email me</a>
                <a href={linkedin}>LinkedIn</a>
                <a href={github}>GitHub</a>
              </p>
            </div>
            <dl className="glance">
              <div><dt>Most recently</dt><dd>Electrinn, EV charging</dd></div>
              <div><dt>Experience</dt><dd>4+ years in production</dd></div>
              <div><dt>Based in</dt><dd>Ankara, Türkiye</dd></div>
              <div><dt>Languages</dt><dd>Turkish, English (C1)</dd></div>
            </dl>
          </div>
          <Timeline />
        </div>
      </div>

      <section id="experience" className="section wrap" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        {jobs.map((j) => (
          <article key={j.id} id={j.id} className="job">
            <div className="job-side">
              <h3>{j.company}</h3>
              <p>{j.role}</p>
              <p className="soft">{j.period}</p>
            </div>
            <div>
              <p className="job-summary">{j.summary}</p>
              <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <ul className="tags" aria-label={`Technologies at ${j.short}`}>{j.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
        <div className="early">
          <div id="internships">
            <h3>Internships</h3>
            {internships.map((j) => (
              <div key={j.company} className="entry">
                <p><strong>{j.company}</strong></p>
                <p>{j.role}</p>
                <p className="soft">{j.period}</p>
                <p>{j.text}</p>
              </div>
            ))}
          </div>
          <div id="education">
            <h3>Education and languages</h3>
            <div className="entry">
              <p><strong>Çankaya University</strong></p>
              <p>B.Sc. in Computer Engineering</p>
              <p className="soft">2017 to 2022</p>
            </div>
            <div className="entry">
              <p><strong>Languages</strong></p>
              <p>Turkish (native), English (C1), German (A1)</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section is-mist" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title">Projects</h2>
          <div className="projects">
            <Project item={finflow} wide />
            <Project item={agentops} />
            <Project item={nexus} />
            <Project item={news} wide />
          </div>
          <h3 className="more-title">Smaller projects</h3>
          <ul className="more">
            {moreProjects.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>
                <div>
                  <p>{p.text}</p>
                  <p className="soft">{p.tech}</p>
                </div>
                <p className="links">
                  {p.live && <a href={p.live}>{p.liveLabel}</a>}
                  {p.code && <a href={p.code}>Code<span className="sr"> for {p.name}</span></a>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="section wrap" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.name}>
              <h3>{s.name}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
