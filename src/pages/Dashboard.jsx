import { useState } from 'react';
import { DASH } from '../data';
import { TextField } from '../components/Field';
import Button from '../components/Button';

const prov = ['all', 'bKash', 'Nagad', 'Rocket', 'Bank', 'MFI'];
const n = (x) => Math.round(x).toLocaleString('en-US');

export default function Dashboard() {
  const [p, setP] = useState('all');
  const s = DASH.share[p];
  const max = Math.max(...DASH.weekly);
  let acc = 0;
  const grad = DASH.status.map((x) => { const a = acc; acc += x.pct; return `${x.color} ${a}% ${acc}%`; }).join(', ');
  return (
    <div className="dash">
      <div className="dash__top">
        <span className="pill pill--amber">Anonymized prototype data</span>
        <TextField select label="প্রদানকারী ফিল্টার" value={p} onChange={(e) => setP(e.target.value)} options={prov} />
      </div>
      {p !== 'all' && <p className="proto">ফিল্টার করা মান সিমুলেটেড আনুমানিক ভাগ ({Math.round(s * 100)}%) — আসল ডেটা নয়।</p>}
      <div className="kpis">
        {[['মোট অভিযোগ', n(DASH.total * s), 'Total complaints'], ['সন্দেহজনক SMS রিপোর্ট', n(DASH.sms * s), 'Suspicious SMS reports'], ['ভুয়া সাপোর্ট-কল রিপোর্ট', n(DASH.calls * s), 'Fake support-call reports'], ['অপ্রত্যাশিত ফি অভিযোগ', n(DASH.fees * s), 'Unexpected-fee complaints'], ['গড় সম্পূর্ণ করার সময়', `${DASH.avgMinutes} মিনিট`, 'Avg. completion time']].map(([l, v, e]) => (
          <div className="kpi" key={e}><span>{l}</span><strong>{v}</strong><span className="en">{e}</span></div>))}
      </div>
      <div className="dash__grid">
        <section className="card"><h2>সাপ্তাহিক অভিযোগ</h2><p className="en">Weekly complaints (simulated)</p>
          <div className="bars" role="img" aria-label="সাপ্তাহিক অভিযোগের বার চার্ট">{DASH.weekly.map((v, i) => (
            <div key={i} className="bars__col"><span>{n(v * s)}</span><i style={{ height: `${(v / max) * 100}%` }} className={i === 7 ? 'last' : ''} /><small>W{i + 1}</small></div>))}</div></section>
        <section className="card"><h2>অভিযোগের অবস্থা</h2><p className="en">Complaint status distribution</p>
          <div className="donutwrap"><div className="donut" style={{ background: `conic-gradient(${grad})` }} role="img" aria-label="স্ট্যাটাস ডোনাট চার্ট" />
            <ul className="legend">{DASH.status.map((x) => <li key={x.id}><i style={{ background: x.color }} />{x.bn} · {x.en} <strong>{x.pct}%</strong></li>)}</ul></div></section>
        <section className="card"><h2>সাধারণ স্ক্যাম বাক্যাংশ</h2><p className="en">Common scam phrases (simulated counts)</p>
          <ul className="phr">{DASH.phrases.map((x) => <li key={x.text}><div><span>{x.text}</span><strong>{n(x.n * s)}</strong></div><div className="track"><i style={{ width: `${(x.n / 38) * 100}%` }} /></div></li>)}</ul></section>
        <section className="card"><h2>এই ড্যাশবোর্ড কী কাজে লাগে?</h2>
          <p>ব্যাংক, MFS প্রদানকারী, MFI ও নিয়ন্ত্রক সংস্থা অভিযোগের গতি, প্রবণতা ও সাধারণ স্ক্যাম বাক্য দেখে দ্রুত সতর্কতা ও ব্যবস্থা নিতে পারবে। কোনো ব্যক্তিগত তথ্য দেখানো হয় না।</p>
          <p className="muted">White-label অভিযোগ-ব্যবস্থাপনা সফটওয়্যার হিসেবে প্রতিষ্ঠান এটি সাবস্ক্রাইব করতে পারে (ব্যবসায়িক মডেল)।</p>
          <Button variant="secondary" to="/home">ব্যবহারকারীর অ্যাপে ফিরুন</Button></section>
      </div>
    </div>
  );
}
