import { useId } from 'react';

export function Field({ label, hint, error, children, id }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id} className="field__label">{label}</label>
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      {children}
      {error && <p className="field__error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}

export function TextField({ label, hint, error, textarea, select, options, ...p }) {
  const id = useId();
  const aria = { 'aria-invalid': !!error || undefined, 'aria-describedby': [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined };
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {textarea ? <textarea id={id} className="input input--area" {...aria} {...p} />
        : select ? <select id={id} className="input" {...aria} {...p}>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
        : <input id={id} className="input" {...aria} {...p} />}
    </Field>
  );
}
