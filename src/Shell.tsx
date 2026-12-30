import type { ReactNode } from 'react';
import { email, github, linkedin } from './content';
import type { Shot } from './cases';

export const base = import.meta.env.BASE_URL;
export const cv = `${base}Cagil-Disbudak-Resume.pdf`;

export function Picture({ shot, eager, sizes }: { shot: Shot; eager?: boolean; sizes: string }) {
  const [small, large] = shot.widths;
  const src = (w: number) => `${base}shots/${shot.name}-${w}.webp`;
  return (
    <img
      className="shot"
      src={src(large)}
      srcSet={`${src(small)} ${small}w, ${src(large)} ${large}w`}
      sizes={sizes}
      width={large}
      height={Math.round(large * 0.625)}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export function Shell({ home, children }: { home?: boolean; children: ReactNode }) {
  const at = (id: string) => (home ? `#${id}` : `${base}#${id}`);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="me" href={home ? '#main' : base}>
            <strong>Çağıl Dişbudak</strong>
            <span>Software engineer</span>
          </a>
          <nav aria-label="Main">
            <a href={at('work')}>Work</a>
            <a href={at('projects')}>Projects</a>
            <a href={at('skills')} className="wide-only">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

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
