import { useState } from 'react';
import Button from '../components/Button';
import ProviderSelect from '../components/ProviderSelect';
import { TextField } from '../components/Field';
import { Banner } from '../components/States';
import { CHECK_KINDS, SAMPLE_MESSAGE } from '../data';
import { analyze, hasSensitiveValue } from '../data/analyzer';
import { useStore } from '../store';
import { navigate } from '../router';

export default function Checker() {
  const { provider, setProvider, setLastCheck } = useStore();
  const [kind, setKind] = useState('sms');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const k = CHECK_KINDS.find((x) => x.id === kind);

  const submit = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return setError('যাচাই করতে আগে বার্তাটি লিখুন বা পেস্ট করুন। চাইলে “উদাহরণ বার্তা” বোতাম চাপুন।');
    if (t.length < 8) return setError('বার্তাটি খুব ছোট। আরও কিছু অংশ যোগ করুন।');
    if (hasSensitiveValue(t)) return setError('বার্তায় আসল PIN বা OTP আছে মনে হচ্ছে। সেই সংখ্যাগুলো মুছে দিয়ে আবার চেষ্টা করুন — Jachai কখনো এগুলো চায় না।');
    setError(''); setLoading(true);
    setTimeout(() => {
      setLastCheck({ text: t, kind, provider, ...analyze(t) });
      setLoading(false);
      navigate('/result');
    }, 900);
  };

  return (
    <form onSubmit={submit} noValidate className="form-card">
      <ProviderSelect value={provider} onChange={setProvider} />
      <fieldset className="provider-select">
        <legend>কী যাচাই করবেন?</legend>
        <div className="chips" role="radiogroup" aria-label="যাচাইয়ের ধরন">
          {CHECK_KINDS.map((c) => (
            <button type="button" key={c.id} role="radio" aria-checked={kind === c.id} className={`chip ${kind === c.id ? 'chip--on' : ''}`} onClick={() => setKind(c.id)}>{c.bn}</button>
          ))}
        </div>
      </fieldset>
      <TextField textarea rows={6} label="সন্দেহজনক বার্তা · Suspicious message" hint={k.hint} value={text}
        onChange={(e) => { setText(e.target.value); setError(''); }} error={error} placeholder="এখানে লিখুন বা পেস্ট করুন…" />
      <div className="btnrow">
        <Button variant="secondary" onClick={() => { setText(SAMPLE_MESSAGE); setKind('sms'); setProvider('bKash'); setError(''); }}>উদাহরণ বার্তা দিন</Button>
        <Button variant="secondary" onClick={async () => { try { const t = await navigator.clipboard.readText(); if (t) { setText(t); setError(''); } else setError('ক্লিপবোর্ড খালি।'); } catch { setError('পেস্ট করতে ব্রাউজার অনুমতি দেয়নি। বার্তাটি ম্যানুয়ালি পেস্ট করুন।'); } }}>পেস্ট করুন</Button>
      </div>
      <Banner kind="warn" icon="info">এখানে কোনো PIN, OTP বা পাসওয়ার্ড লিখবেন না। লিংক থাকলে তাতে ক্লিক করবেন না।</Banner>
      <Button type="submit" loading={loading} block icon="shield">{loading ? 'যাচাই চলছে…' : 'যাচাই করুন'}</Button>
      <p className="proto">ফলাফল ব্রাউজারেই সিমুলেটেড — কোনো ডেটা কোথাও পাঠানো হয় না।</p>
    </form>
  );
}
