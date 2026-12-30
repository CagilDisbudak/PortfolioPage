import SagaDemo from './SagaDemo';
import { base, Picture, Shell } from './Shell';
import { cases, type Case } from './cases';

export default function CasePage({ item }: { item: Case }) {
  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  return (
    <Shell>
      <article>
        <header className="case-head wrap">
          <p><a href={`${base}#projects`}>All projects</a></p>
          <h1>{item.name}</h1>
          <div className="hero-text">
            <p className="lead">{item.what}</p>
            <div>
              <p>Personal project, 2026</p>
              <p className="tech">{item.tech}</p>
              <p className="links"><a className="button" href={item.code}>See the code on GitHub</a></p>
            </div>
          </div>
          <Picture shot={item.cover} eager sizes="(max-width: 1280px) 92vw, 1150px" />
        </header>

        <section className="section wrap split">
          <h2>The problem</h2>
          <p className="lead">{item.problem}</p>
        </section>

        <section className="proof">
          <div className="wrap proof-grid">
            <div>
              <h2>How it works</h2>
              <p>{item.howIntro}</p>
            </div>
            {item.steps ? (
              <ol className="sheet rows">
                {item.steps.map((s) => (
                  <li key={s.what} className={s.person ? 'is-person' : undefined}>
                    <strong>{s.who}</strong>
                    <span>{s.what}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <SagaDemo />
            )}
          </div>
        </section>

        <section className="section wrap split">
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

        <div className={item.shots.length > 1 ? 'wrap gallery' : 'wrap gallery is-single'}>
          {item.shots.map((s) => (
            <figure key={s.name}>
              <Picture shot={s} sizes={item.shots.length > 1 ? '(max-width: 900px) 92vw, 560px' : '(max-width: 1280px) 92vw, 1150px'} />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>

        <section className="section wrap split">
          <h2>Results</h2>
          <dl className="results">
            {item.results.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <h2>Limits</h2>
          <ul className="points">{item.limits.map((l) => <li key={l}>{l}</li>)}</ul>
        </section>

        <aside className="next" aria-label="Next project">
          <a className="wrap" href={`${base}projects/${next.slug}/`}>
            <span>Next project</span>
            <strong>{next.name}</strong>
            <span>{next.what}</span>
          </a>
        </aside>
      </article>
    </Shell>
  );
}
