import Button from '../components/Button';
import RiskBadge from '../components/RiskBadge';
import Icon from '../components/Icon';
import { EmptyState } from '../components/States';
import { useStore } from '../store';
import { navigate } from '../router';
import { CHECK_KINDS } from '../data';

const HEAD = {
  high: 'এই বার্তায় প্রতারণার শক্তিশালী লক্ষণ রয়েছে।',
  medium: 'এই বার্তায় কিছু সতর্কসংকেত রয়েছে।',
  low: 'এই বার্তায় বড় কোনো সতর্কসংকেত পাওয়া যায়নি — তবুও সতর্ক থাকুন।',
};
const HEAD_EN = { high: 'This message contains strong warning signs.', medium: 'This message contains some warning signs.', low: 'No major warning signs found — stay cautious.' };

export default function Result() {
  const { lastCheck: r, resetDraft, setEmergency } = useStore();
  if (!r) return <EmptyState title="এখনো কোনো বার্তা যাচাই হয়নি" actions={<Button to="/check">বার্তা যাচাই করুন</Button>}>প্রথমে একটি বার্তা যাচাই করুন, তারপর ফলাফল এখানে দেখা যাবে।</EmptyState>;
  const kindBn = CHECK_KINDS.find((k) => k.id === r.kind)?.bn || 'বার্তা';
  const toComplaint = () => {
    const why = r.reasons.map((x) => x.title).join('; ');
    resetDraft({ step: 2, provider: r.provider, incident: r.kind === 'call' ? 'call' : 'sms',
      description: `আমি একটি সন্দেহজনক ${kindBn} পেয়েছি, যেখানে নিচের সতর্কসংকেত লক্ষ করা গেছে: ${why || 'সন্দেহজনক বিষয়বস্তু'}। আমি কোনো তথ্য শেয়ার করিনি।` });
    navigate('/complaint');
  };
  return (
    <>
      <section className={`verdict verdict--${r.level}`} aria-live="polite">
        <RiskBadge level={r.level} />
        <h2>{HEAD[r.level]}</h2>
        <p className="en">{HEAD_EN[r.level]}</p>
        <p>এটি নিশ্চিত প্রতারণা — এমন দাবি আমরা করছি না; এটি শুধু বার্তার লক্ষণ দেখে একটি সতর্কবার্তা। কাউকে অপরাধী বলা হচ্ছে না।</p>
      </section>
      <section className="card" aria-labelledby="msg-h">
        <h2 id="msg-h">আপনার দেওয়া বার্তা</h2>
        <p className="msgbox" lang="bn">{r.segments.map((s, i) => s.flag ? <mark key={i} className={`hl hl--${s.flag}`}>{s.t}</mark> : <span key={i}>{s.t}</span>)}</p>
        <p className="muted">রঙিন অংশগুলো সতর্কসংকেত। প্রদানকারী: {r.provider}</p>
      </section>
      <section aria-labelledby="why-h">
        <h2 id="why-h">কেন সতর্ক থাকবেন?</h2>
        {r.reasons.length === 0 ? <p className="muted">কোনো নির্দিষ্ট সতর্কসংকেত পাওয়া যায়নি।</p> :
          <ul className="reasons">{r.reasons.map((x) => (
            <li key={x.id}><span className={`reasons__ic hl hl--${x.id}`}><Icon name="alert" size={20} /></span>
              <div><strong>{x.title}</strong><span className="en">{x.en}</span><p>{x.desc}</p></div></li>))}</ul>}
      </section>
      <section className="instruction"><Icon name="lock" size={32} /><div><strong>কোনো PIN, OTP বা পাসওয়ার্ড শেয়ার করবেন না।</strong><span className="en">Do not share any PIN, OTP or password.</span></div></section>
      <div className="btnrow btnrow--stack">
        <Button onClick={() => setEmergency(true)} icon="phone">অফিসিয়াল সহায়তা</Button>
        <Button variant="secondary" onClick={toComplaint} icon="file">অভিযোগ তৈরি করুন</Button>
        <Button variant="ghost" to="/check">আবার যাচাই করুন</Button>
      </div>
      <p className="proto">সিমুলেটেড বিশ্লেষণ · আসল ব্যাংক/MFS ডেটার সঙ্গে যুক্ত নয়</p>
    </>
  );
}
