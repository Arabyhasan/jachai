const STEPS = ['প্রদানকারী', 'ঘটনার ধরন', 'লেনদেনের তথ্য', 'প্রমাণ', 'পর্যালোচনা'];
export default function Stepper({ step }) {
  return (
    <nav aria-label="ধাপ" className="stepper">
      <p className="stepper__count">ধাপ {step + 1}/{STEPS.length} · <strong>{STEPS[step]}</strong></p>
      <ol className="stepper__bar">{STEPS.map((s, i) => <li key={s} className={i <= step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}><span className="sr">{s}</span></li>)}</ol>
    </nav>
  );
}
