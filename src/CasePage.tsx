import SagaDemo from './SagaDemo';
import { base, Picture, Shell } from './Shell';
import { cases, type Case } from './cases';

export default function CasePage({ item }: { item: Case }) {
  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  return (
    <Shell>
      <article>
        <header className="case-head">
          <div className="wrap">
            <p><a href={`${base}#projects`}>All projects</a></p>
            <h1>{item.name}</h1>
            <p className="lead">{item.what}</p>
            <p className="links">
              {item.live && <a className="button" href={item.live}>Open the site</a>}
              <a className={item.live ? undefined : 'button'} href={item.code}>See the code on GitHub</a>
            </p>
          </div>
        </header>
        <div className="wrap case-cover">
          <Picture shot={item.cover} eager sizes="(max-width: 1100px) 92vw, 1040px" />
        </div>

        <div className="wrap case-body">
          <section className="split">
            <h2>The problem</h2>
            <div>
              <p className="lead">{item.problem}</p>
              <ul className="tags" aria-label="Technologies">{item.tech.split(', ').map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </section>

          <section className="split">
            <div>
              <h2>How it works</h2>
              <p className="soft">{item.howIntro}</p>
            </div>
            {item.steps ? (
              <ol className="steps">
                {item.steps.map((s) => (
                  <li key={s.what} className={s.person ? 'is-person' : undefined}>
                    <strong>{s.who}</strong>
                    <p>{s.what}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <SagaDemo />
            )}
          </section>

          <section>
            <h2>Decisions</h2>
            <div className="decisions">
              {item.decisions.map((d) => (
                <div key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="gallery">
            {item.shots.map((s) => (
              <figure key={s.name}>
                <Picture shot={s} sizes="(max-width: 900px) 92vw, 570px" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>

          <section className="split">
            <h2>Results</h2>
            <dl className="results">
              {item.results.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </section>

          <section className="split">
            <h2>Limits</h2>
            <ul className="points">{item.limits.map((l) => <li key={l}>{l}</li>)}</ul>
          </section>
        </div>

        <aside className="next" aria-label="Next project">
          <a className="wrap" href={`${base}projects/${next.slug}/`}>
            <span className="soft">Next project</span>
            <strong>{next.name}</strong>
            <span>{next.what}</span>
          </a>
        </aside>
      </article>
    </Shell>
  );
}
