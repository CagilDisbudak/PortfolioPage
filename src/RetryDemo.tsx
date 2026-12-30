import { useEffect, useRef, useState } from 'react';

const KWH = 12.4;
const EVENT = '7f3a';
const ROWS = 4;
const FLIGHT_MS = 900; // keep in step with the token animations in site.css

type Result = 'applied' | 'ignored' | 'double';
type Report = { id: number; result: Result };

const label: Record<Result, string> = {
  applied: 'Added to the bill',
  ignored: 'Seen before, skipped',
  double: 'Added again',
};

// The idea behind idempotent webhook processing, small enough to try by hand:
// a charger re-sends the same report, and the bill must not change.
export default function RetryDemo() {
  const [check, setCheck] = useState(true);
  const [reports, setReports] = useState<Report[]>([{ id: 1, result: 'applied' }]);
  const [flying, setFlying] = useState<Report | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const total = reports.filter((r) => r.result !== 'ignored').length * KWH;
  const wrong = reports.some((r) => r.result === 'double');
  const shown = reports.slice(-ROWS);
  const last = reports[reports.length - 1];

  const send = () => {
    if (flying) return;
    const next: Report = { id: last.id + 1, result: check ? 'ignored' : 'double' };
    const land = () => {
      setReports((rs) => [...rs, next]);
      setFlying(null);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return land();
    setFlying(next);
    timer.current = setTimeout(land, FLIGHT_MS);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setFlying(null);
    setCheck(true);
    setReports([{ id: 1, result: 'applied' }]);
  };

  return (
    <section className="proof" aria-labelledby="demo-title">
      <div className="wrap proof-grid">
        <div>
          <h2 id="demo-title">Send it twice, charge it once</h2>
          <p>
            A car charger reports {KWH} kWh, loses its connection and sends the same report again. The report carries
            an ID, so the server can tell it has already been counted.
          </p>
          <div className="demo-controls">
            <button type="button" className="button" onClick={send} aria-disabled={flying !== null}>
              Send it again
            </button>
            <label className="switch">
              <input
                type="checkbox"
                role="switch"
                checked={check}
                disabled={flying !== null}
                onChange={(e) => setCheck(e.target.checked)}
              />
              Check for duplicates
            </label>
          </div>
          <p className="demo-hint">
            {reports.length > 1 ? (
              <button type="button" className="plain" onClick={reset}>Start over</button>
            ) : (
              'Then switch the check off and send it once more.'
            )}
          </p>
        </div>

        <div className="sheet">
          <div className="track" aria-hidden="true">
            <span className="stop">Charger</span>
            <span className={check ? 'stop' : 'stop is-off'}>{check ? 'Duplicate check' : 'No check'}</span>
            <span className="stop">Bill</span>
            {flying && <span key={flying.id} className={`token goes-${flying.result}`}>{EVENT}</span>}
          </div>

          <ol className="rows log" start={shown[0].id}>
            {Array.from({ length: ROWS }, (_, i) => {
              const r = shown[i];
              return r ? (
                <li key={r.id} className={`is-${r.result}`}>
                  <span>Report {r.id}</span>
                  <span>ID {EVENT}</span>
                  <span>{KWH} kWh</span>
                  <span>{label[r.result]}</span>
                </li>
              ) : (
                <li key={`empty-${i}`} aria-hidden="true" />
              );
            })}
          </ol>

          <p className={wrong ? 'bill is-wrong' : 'bill'}>
            <span>{wrong ? 'The driver is overcharged' : 'The driver pays for'}</span>
            <strong>{total.toFixed(1)} kWh</strong>
          </p>
          <p className="sr" role="status">
            {last.id > 1 && `Report ${last.id}: ${label[last.result]}. The driver pays for ${total.toFixed(1)} kWh.`}
          </p>
        </div>
      </div>
    </section>
  );
}
