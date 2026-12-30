import { useState } from 'react';

const KWH = 12.4;
const ROWS = 4;

type Report = { id: number; result: 'applied' | 'ignored' | 'double' };

const label = { applied: 'Added to the bill', ignored: 'Ignored, already counted', double: 'Added again' };

// The idea behind idempotent webhook processing, small enough to try by hand:
// a charger re-sends the same report, and the bill must not change.
export default function RetryDemo() {
  const [check, setCheck] = useState(true);
  const [reports, setReports] = useState<Report[]>([{ id: 1, result: 'applied' }]);

  const billed = reports.filter((r) => r.result !== 'ignored').length * KWH;
  const wrong = reports.some((r) => r.result === 'double');
  const shown = reports.slice(-ROWS);

  const send = () =>
    setReports((rs) => [...rs, { id: rs.length + 1, result: check ? 'ignored' : 'double' }]);

  return (
    <section className="demo" aria-labelledby="demo-title">
      <h2 id="demo-title">Send it twice, count it once</h2>
      <p>
        A car charger reports {KWH} kWh, loses its connection and sends the same report again. The driver should still
        pay once.
      </p>

      <ol className="printout" start={shown[0].id}>
        {Array.from({ length: ROWS }, (_, i) => {
          const r = shown[i];
          return r ? (
            <li key={r.id} className={`is-${r.result}`}>
              <span>Report {r.id}</span>
              <span>{KWH} kWh</span>
              <span>{label[r.result]}</span>
            </li>
          ) : (
            <li key={`empty-${i}`} aria-hidden="true" />
          );
        })}
      </ol>

      <p className={wrong ? 'bill is-wrong' : 'bill'} role="status">
        <span>{wrong ? 'The driver is overcharged' : 'The driver pays for'}</span>
        <strong>{billed.toFixed(1)} kWh</strong>
      </p>

      <div className="demo-controls">
        <button type="button" className="button" onClick={send}>
          Send the same report
        </button>
        <label className="switch">
          <input type="checkbox" role="switch" checked={check} onChange={(e) => setCheck(e.target.checked)} />
          Check for duplicates
        </label>
        {reports.length > 1 && (
          <button type="button" className="plain" onClick={() => { setReports([{ id: 1, result: 'applied' }]); setCheck(true); }}>
            Start over
          </button>
        )}
      </div>
    </section>
  );
}
