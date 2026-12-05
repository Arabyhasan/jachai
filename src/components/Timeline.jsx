import { STATUS_STEPS } from '../data';
import Icon from './Icon';

// stage = index of the current step (0..5). At stage 5 every step is complete.
export default function Timeline({ stage }) {
  return (
    <ol className="timeline" aria-label="অভিযোগের অবস্থা (সিমুলেটেড)">
      {STATUS_STEPS.map((s, i) => {
        const state = i < stage || stage === 5 ? 'done' : i === stage ? 'current' : 'pending';
        return (
          <li key={s.en} className={`tl tl--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="tl__dot">{state === 'done' ? <Icon name="check" size={16} /> : state === 'current' ? <Icon name="clock" size={16} /> : i + 1}</span>
            <div><strong>{s.bn}</strong><span className="en">{s.en}</span></div>
          </li>
        );
      })}
    </ol>
  );
}
