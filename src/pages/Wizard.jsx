import { useState } from 'react';
import Stepper from '../components/Stepper';
import Button from '../components/Button';
import ProviderSelect from '../components/ProviderSelect';
import { TextField } from '../components/Field';
import { Banner } from '../components/States';
import Icon from '../components/Icon';
import { INCIDENTS, EVIDENCE } from '../data';
import { hasSensitiveValue } from '../data/analyzer';
import { useStore } from '../store';
import { navigate } from '../router';
import { fmtDate, taka } from '../utils';

export default function Wizard() {
  const { draft: d, patchDraft } = useStore();
  const [err, setErr] = useState({});
  const step = d.step;
  const go = (n) => { patchDraft({ step: n }); setErr({}); window.scrollTo?.(0, 0); };

  const validate = () => {
    const x = {};
    if (step === 0 && !d.provider) x.provider = 'একটি প্রদানকারী বাছাই করুন।';
    if (step === 1 && !d.incident) x.incident = 'ঘটনার একটি ধরন বাছাই করুন।';
    if (step === 2) {
      if (!d.dateTime) x.dateTime = 'তারিখ ও সময় দিন।';
      if (!d.amount || Number(d.amount) <= 0) x.amount = 'সঠিক পরিমাণ লিখুন (০-র বেশি)।';
      if (d.txnId && !/^[A-Za-z0-9-]{4,30}$/.test(d.txnId)) x.txnId = 'শুধু ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন (৪–৩০ অক্ষর)।';
      if (d.counterparty && !/^(01\d{9}|01[Xx\d]{2}[-\s]?[Xx\d]{6,})$/.test(d.counterparty.trim())) x.counterparty = 'নম্বর ০১ দিয়ে শুরু করে ১১ সংখ্যার হতে হবে (বা ০১XXXXXXXXX মাস্ক করুন)।';
      if (!d.description || d.description.trim().length < 10) x.description = 'কী ঘটেছে সংক্ষেপে লিখুন (কমপক্ষে ১০ অক্ষর)।';
      else if (hasSensitiveValue(d.description)) x.description = 'বিবরণে PIN/OTP/পাসওয়ার্ডের মান থাকলে তা মুছে দিন। Jachai এগুলো চায় না।';
    }
    setErr(x); return Object.keys(x).length === 0;
  };
  const next = () => { if (validate()) { if (step === 4) navigate('/preview'); else go(step + 1); } };
  const inc = INCIDENTS.find((i) => i.id === d.incident);
  const toggle = (id) => patchDraft({ evidence: d.evidence.includes(id) ? d.evidence.filter((x) => x !== id) : [...d.evidence, id] });

  return (
    <div className="form-card">
      <Stepper step={step} />
      {step === 0 && (<>
        <h2>কোন প্রদানকারীর বিষয়ে অভিযোগ?</h2>
        <ProviderSelect value={d.provider} onChange={(v) => { patchDraft({ provider: v }); setErr({}); }} />
        {err.provider && <p className="field__error" role="alert">{err.provider}</p>}
      </>)}
      {step === 1 && (<>
        <h2>কী ঘটেছে?</h2>
        <div className="radios" role="radiogroup" aria-label="ঘটনার ধরন">
          {INCIDENTS.map((i) => (
            <button type="button" key={i.id} role="radio" aria-checked={d.incident === i.id} className={`radio ${d.incident === i.id ? 'radio--on' : ''}`} onClick={() => { patchDraft({ incident: i.id }); setErr({}); }}>
              <span className="radio__dot">{d.incident === i.id && <Icon name="check" size={14} />}</span>
              <span><strong>{i.bn}</strong><span className="en">{i.en}</span></span>
            </button>))}
        </div>
        {err.incident && <p className="field__error" role="alert">{err.incident}</p>}
      </>)}
      {step === 2 && (<>
        <h2>লেনদেনের তথ্য</h2>
        <Banner kind="warn" icon="info">শুধু ডামি বা নমুনা তথ্য দিন। কোনো PIN, OTP, পাসওয়ার্ড, NID বা পূর্ণ অ্যাকাউন্ট তথ্য দেবেন না।</Banner>
        <TextField label="তারিখ ও সময়" type="datetime-local" value={d.dateTime} onChange={(e) => patchDraft({ dateTime: e.target.value })} error={err.dateTime} />
        <TextField label="পরিমাণ (৳)" type="number" inputMode="numeric" min="0" value={d.amount} onChange={(e) => patchDraft({ amount: e.target.value })} error={err.amount} placeholder="যেমন 5000" />
        <TextField label="Transaction ID (ঐচ্ছিক)" hint="নমুনা: TXN-DEMO-8K2P41" value={d.txnId} onChange={(e) => patchDraft({ txnId: e.target.value })} error={err.txnId} />
        <TextField label="প্রেরক/প্রাপকের নম্বর (ঐচ্ছিক)" hint="মাস্ক করা নমুনা: 01XXXXXXXXX" value={d.counterparty} onChange={(e) => patchDraft({ counterparty: e.target.value })} error={err.counterparty} />
        <TextField textarea rows={4} label="সংক্ষিপ্ত বিবরণ" value={d.description} onChange={(e) => patchDraft({ description: e.target.value })} error={err.description} placeholder="কী ঘটেছে সংক্ষেপে লিখুন…" />
      </>)}
      {step === 3 && (<>
        <h2>প্রমাণের তালিকা</h2>
        <p className="muted">আপনার কাছে যা আছে তা টিক দিন। (ফাইল আপলোড এই প্রোটোটাইপে সিমুলেটেড — কিছু পাঠানো হয় না।)</p>
        <div className="checks">
          {EVIDENCE.map((e) => (
            <label key={e.id} className={`check ${d.evidence.includes(e.id) ? 'check--on' : ''}`}>
              <input type="checkbox" checked={d.evidence.includes(e.id)} onChange={() => toggle(e.id)} /><span className="check__box"><Icon name="check" size={14} /></span>{e.bn}
            </label>))}
        </div>
        <Banner kind="warn" icon="info">PIN, OTP বা পাসওয়ার্ড দেখা যায় এমন স্ক্রিনশট রাখবেন না বা পাঠাবেন না।</Banner>
      </>)}
      {step === 4 && (<>
        <h2>তথ্য মিলিয়ে দেখুন</h2>
        <dl className="kv kv--list">
          <div><dt>প্রদানকারী</dt><dd>{d.provider}<button className="linkbtn" onClick={() => go(0)}>বদলান</button></dd></div>
          <div><dt>ঘটনার ধরন</dt><dd>{inc?.bn}<button className="linkbtn" onClick={() => go(1)}>বদলান</button></dd></div>
          <div><dt>তারিখ ও সময়</dt><dd>{fmtDate(d.dateTime)}</dd></div>
          <div><dt>পরিমাণ</dt><dd>{taka(d.amount)}</dd></div>
          <div><dt>Transaction ID</dt><dd>{d.txnId || '—'}</dd></div>
          <div><dt>প্রেরক/প্রাপকের নম্বর</dt><dd>{d.counterparty || '—'}</dd></div>
          <div><dt>বিবরণ</dt><dd>{d.description}<button className="linkbtn" onClick={() => go(2)}>বদলান</button></dd></div>
          <div><dt>প্রমাণ</dt><dd>{d.evidence.length ? `${d.evidence.length}টি নির্বাচিত` : 'কোনোটি নয়'}<button className="linkbtn" onClick={() => go(3)}>বদলান</button></dd></div>
        </dl>
        <Banner kind="info" icon="info">জমা দেওয়ার আগে সব তথ্য ঠিক আছে কি না দেখে নিন।</Banner>
      </>)}
      <div className="btnrow wizard__nav">
        {step > 0 ? <Button variant="secondary" onClick={() => go(step - 1)}>পিছনে</Button> : <Button variant="ghost" to="/home">বাতিল</Button>}
        <Button onClick={next}>{step === 4 ? 'অভিযোগ প্রিভিউ তৈরি করুন' : 'পরবর্তী'}</Button>
      </div>
    </div>
  );
}
