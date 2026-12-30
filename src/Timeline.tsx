import type { CSSProperties } from 'react';
import { internships, jobs } from './content';

// Ten years drawn to scale. Positions are fractions of the axis, so one year is
// always one tenth of the width. The degree has year precision only, so it runs
// from the middle of its first year to the middle of its last.
const start = 2017;
const end = 2027;
const place = (from: number, to: number) =>
  ({ '--from': (from - start) / (end - start), '--span': (to - from) / (end - start) }) as CSSProperties;

export default function Timeline() {
  const years = Array.from({ length: end - start }, (_, i) => start + i);
  return (
    <div className="timeline" role="group" aria-label="Career timeline, 2017 to now">
      <div className="lane">
        <a className="bar is-study" href="#education" style={place(2017.5, 2022.5)}>
          <strong>Çankaya University</strong>
          <span>B.Sc. in Computer Engineering</span>
        </a>
        {[...jobs].reverse().map((j) => (
          <a key={j.id} className={j.to === end ? 'bar is-now' : 'bar'} href={`#${j.id}`} style={place(j.from, j.to)}>
            <strong>{j.short}</strong>
            <span>{j.length}</span>
          </a>
        ))}
      </div>
      <div className="lane is-thin">
        {[...internships].reverse().map((j, i) => (
          <a key={j.company} className={i === 0 ? 'tick is-left' : 'tick'} href="#internships" style={place(j.from, j.to)}>
            <span>{j.company.split(' ')[0]} internship</span>
          </a>
        ))}
      </div>
      <div className="axis" aria-hidden="true">
        {years.map((y) => <span key={y}>{y}</span>)}
      </div>
    </div>
  );
}
