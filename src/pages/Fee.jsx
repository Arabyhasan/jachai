import { useState } from 'react';
import Button from '../components/Button';
import { TextField } from '../components/Field';
import { Banner } from '../components/States';
import { PROVIDERS, TRANSACTION_TYPES } from '../data';
import { useStore } from '../store';
import { navigate } from '../router';
import { taka } from '../utils';

export default function Fee() {
  const { resetDraft } = useStore();
  const [f, setF] = useState({ provider: 'bKash', type: 'Cash out', amount: '5000', fee: '95', date: '2026-12-05' });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState(null);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setRes(null); setErr({ ...err, [k]: '' }); };

  const calc = (e) => {
    e.preventDefault();
    const a = Number(f.amount), d = Number(f.fee); const x = {};
    if (!f.amount || !(a > 0)) x.amount = 'সঠিক পরিমাণ লিখুন (০-র বেশি)।';
    if (f.fee === '' || !(d >= 0)) x.fee = 'কর্তনের পরিমাণ লিখুন (০ বা বেশি)।';
    else if (a > 0 && d > a) x.fee = 'কর্তন মূল পরিমাণের চেয়ে বেশি হতে পারে না।';
    if (!f.date) x.date = 'তারিখ বাছাই করুন।';
    setErr(x); if (Object.keys(x).length) return;
    setLoading(true); setRes(null);
    setTimeout(() => { setLoading(false); setRes({ a, d, pct: ((d / a) * 100).toFixed(2) }); }, 700);
  };

  const toComplaint = () => {
    resetDraft({ step: 2, provider: f.provider, incident: 'fee', amount: String(f.amount), dateTime: `${f.date}T12:00`,
      description: `${f.provider}-এ ${f.type} লেনদেনে ${taka(f.amount)}-এর বিপরীতে ${taka(f.fee)} কর্তন হয়েছে। কর্তনের কারণ ও প্রযোজ্য চার্জ নিশ্চিত করার অনুরোধ জানাচ্ছি।` });
    navigate('/complaint');
  };

  return (
    <>
      <form onSubmit={calc} noValidate className="form-card">
        <Banner kind="info" icon="info">লেনদেনের তথ্য দিন — আমরা কর্তনের হিসাব সহজ করে দেখাব। এখানে PIN/OTP লাগবে না।</Banner>
        <TextField select label="প্রদানকারী · Provider" value={f.provider} onChange={set('provider')} options={PROVIDERS.map((p) => p.id)} />
        <TextField select label="লেনদেনের ধরন · Transaction type" value={f.type} onChange={set('type')} options={TRANSACTION_TYPES} />
        <div className="grid2">
          <TextField label="পরিমাণ (৳) · Amount" inputMode="numeric" type="number" min="0" value={f.amount} onChange={set('amount')} error={err.amount} />
          <TextField label="জানানো কর্তন (৳) · Reported deduction" inputMode="numeric" type="number" min="0" value={f.fee} onChange={set('fee')} error={err.fee} />
        </div>
        <TextField label="তারিখ · Date" type="date" value={f.date} onChange={set('date')} error={err.date} />
        <Button type="submit" loading={loading} block icon="calc">{loading ? 'হিসাব চলছে…' : 'হিসাব করুন'}</Button>
      </form>
      {res && (
        <section className="result-card" aria-live="polite">
          <p className="pill pill--amber">তথ্যমূলক প্রোটোটাইপ ফলাফল · Informational prototype result</p>
          <dl className="kv">
            <div><dt>প্রবেশ করানো পরিমাণ</dt><dd>{taka(res.a)}</dd></div>
            <div><dt>জানানো কর্তন</dt><dd>{taka(res.d)}</dd></div>
            <div><dt>কর্তনের হার (গণনা)</dt><dd>{res.pct}%</dd></div>
          </dl>
          <div className="verify"><strong>এই কর্তনটি অফিসিয়াল প্রদানকারীর সঙ্গে যাচাই করুন।</strong>
            <span className="en">Verify this deduction with the official provider.</span>
            <p>প্রোটোটাইপ আপনার প্রদানকারীর অফিসিয়াল চার্জ তালিকা দেখতে পারে না; তাই এটি কোনো সিদ্ধান্ত নয়। অফিসিয়াল অ্যাপ বা হেল্পলাইনে নিশ্চিত হোন।</p></div>
          <div className="btnrow btnrow--stack">
            <Button onClick={toComplaint} icon="file">ফি সংক্রান্ত অভিযোগ তৈরি করুন</Button>
            <Button variant="ghost" onClick={() => setRes(null)}>আবার হিসাব করুন</Button>
          </div>
        </section>
      )}
    </>
  );
}
