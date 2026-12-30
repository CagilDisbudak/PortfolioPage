import type { ReactNode } from 'react';
import { email, github, linkedin } from './content';
import type { Shot } from './cases';

export const base = import.meta.env.BASE_URL;
const cv = `${base}Cagil-Disbudak-Resume.pdf`;

export const CvLink = ({ className = 'button' }: { className?: string }) => (
  <a className={className} href={cv} download>Download CV</a>
);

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
          <a className="me" href={home ? '#main' : base}>Çağıl Dişbudak</a>
          <nav aria-label="Main">
            <a href={at('experience')}>Experience</a>
            <a href={at('projects')}>Projects</a>
            <a href={at('skills')}>Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <CvLink className="button is-small" />
        </div>
      </header>

      <main id="main">{children}</main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <div>
            <h2>Contact</h2>
            <a className="mail" href={`mailto:${email}`}>{email}</a>
          </div>
          <ul>
            <li><a href={linkedin}>LinkedIn</a></li>
            <li><a href={github}>GitHub</a></li>
            <li><CvLink className="" /></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
