import { useState } from 'react';

const steps = [
  { name: 'Validate accounts', by: 'Account' },
  { name: 'Check for fraud', by: 'Fraud' },
  { name: 'Reserve the money', by: 'Account' },
  { name: 'Post the ledger entry', by: 'Ledger' },
  { name: 'Capture the money', by: 'Account' },
  { name: 'Complete the payment', by: 'Payment' },
];

const reverse = { name: 'Undo: post a reversal entry', by: 'Ledger' };
const release = { name: 'Undo: release the money', by: 'Account' };
// What the orchestrator undoes when step n fails. Before the money is reserved
// there is nothing to undo; the last step is only a status change.
const undo: Record<number, { name: string; by: string }[]> = { 0: [], 1: [], 2: [], 3: [release], 4: [reverse, release] };

export default function SagaDemo() {
  const [broken, setBroken] = useState<number | null>(null);
  const undone = broken === null ? [] : undo[broken];

  return (
    <div className="sheet saga">
      <ol className="rows">
        {steps.map((s, i) => {
          const state = broken === null || i < broken ? 'done' : i === broken ? 'failed' : 'skipped';
          return (
            <li key={s.name} className={`is-${state}`}>
              <strong>{s.name}</strong>
              <span>{s.by} service</span>
              <span>{{ done: 'Done', failed: 'Failed', skipped: 'Not reached' }[state]}</span>
              {i in undo ? (
                <button type="button" className="plain" onClick={() => setBroken(i === broken ? null : i)}>
                  {i === broken ? 'Fix' : 'Break'}
                  <span className="sr"> “{s.name}”</span>
                </button>
              ) : (
                <span />
              )}
            </li>
          );
        })}
        {undone.map((s) => (
          <li key={s.name} className="is-undo">
            <strong>{s.name}</strong>
            <span>{s.by} service</span>
            <span>Done</span>
            <span />
          </li>
        ))}
      </ol>
      <p className={broken === null ? 'bill' : 'bill is-wrong'} role="status">
        <strong>{broken === null ? 'Payment completed' : 'Payment failed'}</strong>
        <span>
          {broken === null
            ? 'The receiver has the money.'
            : undone.length
              ? 'The sender has all of their money back.'
              : 'No money had moved yet.'}
        </span>
      </p>
    </div>
  );
}
