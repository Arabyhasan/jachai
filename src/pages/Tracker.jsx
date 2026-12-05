import Button from '../components/Button';
import Timeline from '../components/Timeline';
import { Banner } from '../components/States';
import { EmptyState } from '../components/States';
import { useStore } from '../store';
import { navigate } from '../router';
import { STATUS_STEPS } from '../data';
import { fmtDate, taka } from '../utils';

export default function Tracker() {
  const { complaints, activeId, setActiveId, advance, resetDemo, resetDraft, setEmergency } = useStore();
  if (!complaints.length) return <EmptyState actions={<Button to="/complaint">অভিযোগ তৈরি করুন</Button>}>সংরক্ষিত কোনো অভিযোগ নেই।</EmptyState>;
  const c = complaints.find((x) => x.id === activeId) || complaints[0];
  return (
    <>
      <Banner kind="warn" icon="info">Simulated prototype status — সিমুলেটেড অবস্থা। কোনো আসল প্রদানকারীর সঙ্গে যুক্ত নয়।</Banner>
      <div className="tracker">
        <aside aria-label="আপনার অভিযোগ">
          <ul className="clist">
            {complaints.map((x) => (
              <li key={x.id}><button className={`citem ${x.id === c.id ? 'on' : ''}`} onClick={() => setActiveId(x.id)} aria-pressed={x.id === c.id}>
                <strong>{x.id}</strong><span>{x.title}</span><small>{x.provider} · {taka(x.amount)}</small></button></li>))}
          </ul>
          <Button variant="secondary" onClick={() => { resetDraft(); navigate('/complaint'); }}>নতুন অভিযোগ</Button>
        </aside>
        <section className="card">
          <h2>{c.title}</h2>
          <p className="muted">{c.id} · {c.provider} · {taka(c.amount)} · {fmtDate(c.date)}</p>
          <span className="status-pill">{STATUS_STEPS[c.stage].bn} · {STATUS_STEPS[c.stage].en}</span>
          <Timeline stage={c.stage} />
          <div className="btnrow btnrow--stack">
            <Button variant="secondary" disabled={c.stage >= 5} onClick={() => advance(c.id)}>{c.stage >= 5 ? 'সর্বশেষ ধাপে পৌঁছেছে' : 'পরবর্তী ধাপ দেখান (ডেমো)'}</Button>
            <Button variant="ghost" icon="phone" onClick={() => setEmergency(true)}>অফিসিয়াল সহায়তা</Button>
          </div>
          <p className="proto">ডেমোর জন্য “পরবর্তী ধাপ” বোতামে অবস্থা এগোয়। বাস্তবে প্রদানকারীর সাড়ার ওপর নির্ভর করবে।</p>
        </section>
      </div>
      <p><button className="linkbtn" onClick={resetDemo}>ডেমো ডেটা রিসেট করুন</button></p>
    </>
  );
}
