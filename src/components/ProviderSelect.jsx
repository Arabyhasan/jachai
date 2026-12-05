import { PROVIDERS } from '../data';
import Icon from './Icon';

export default function ProviderSelect({ value, onChange, label = 'প্রদানকারী' }) {
  return (
    <fieldset className="provider-select">
      <legend>{label} <span className="en">· Provider</span></legend>
      <div className="chips" role="radiogroup" aria-label={label}>
        {PROVIDERS.map((p) => (
          <button type="button" key={p.id} role="radio" aria-checked={value === p.id}
            className={`chip ${value === p.id ? 'chip--on' : ''}`} onClick={() => onChange(p.id)}>
            {value === p.id && <Icon name="check" size={16} />}{p.id}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
