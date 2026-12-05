import Icon from '../components/Icon';
import SafetyCard from '../components/SafetyCard';
import ProviderSelect from '../components/ProviderSelect';
import Button from '../components/Button';
import { Link } from '../router';
import { useStore } from '../store';
import { LESSONS, STATUS_STEPS } from '../data';
import { taka } from '../utils';

const CARDS = [
  { to: '/check', icon: 'msg', t: 'সন্দেহজনক বার্তা যাচাই করুন', en: 'Check a suspicious message', main: true },
  { to: '/fee', icon: 'calc', t: 'ফি বা কর্তন বুঝুন', en: 'Understand a fee or deduction' },
  { to: '/complaint', icon: 'file', t: 'অভিযোগ তৈরি করুন', en: 'Create a complaint' },
];

export default function Home() {
  const { provider, setProvider, complaints, setActiveId, setEmergency } = useStore();
  const latest = complaints[0];
  return (
    <>
      <section className="hello">
        <div><h2>আসসালামু আলাইকুম</h2><p className="en">How can we help today?</p></div>
        <Button variant="secondary" icon="phone" onClick={() => setEmergency(true)}>জরুরি সাহায্য</Button>
      </section>
      <ProviderSelect value={provider} onChange={setProvider} label="আপনার প্রদানকারী" />
      <section className="actions" aria-label="মূল কাজ">
        {CARDS.map((c) => (
          <Link key={c.to} to={c.to} className={`action ${c.main ? 'action--main' : ''}`}>
            <span className="action__icon"><Icon name={c.icon} size={30} /></span>
            <span className="action__text"><strong>{c.t}</strong><span className="en">{c.en}</span></span>
            <Icon name="chev" size={22} />
          </Link>
        ))}
      </section>
      <div className="two">
        <section aria-labelledby="tip-h">
          <div className="sechead"><h2 id="tip-h">সাম্প্রতিক নিরাপত্তা টিপস</h2><Link to="/learn">সব দেখুন</Link></div>
          <SafetyCard lesson={LESSONS[0]} />
          <div className="spacer" />
          <SafetyCard lesson={LESSONS[2]} compact />
        </section>
        <section aria-labelledby="rc-h">
          <div className="sechead"><h2 id="rc-h">সাম্প্রতিক অভিযোগের অবস্থা</h2><Link to="/tracker">সব দেখুন</Link></div>
          {latest && (
            <Link to="/tracker" className="card complaint-mini" onClick={() => setActiveId(latest.id)}>
              <div className="row"><strong>{latest.title}</strong></div>
              <p className="muted">{latest.provider} · {taka(latest.amount)} · {latest.id}</p>
              <span className="status-pill">{STATUS_STEPS[latest.stage].bn} · {STATUS_STEPS[latest.stage].en}</span>
              <p className="proto">প্রোটোটাইপ ডেটা · Simulated</p>
            </Link>
          )}
        </section>
      </div>
    </>
  );
}
