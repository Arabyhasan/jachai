import { useState } from 'react';
import Button from '../components/Button';
import { Banner, EmptyState, SuccessState } from '../components/States';
import { INCIDENTS, EVIDENCE } from '../data';
import { useStore } from '../store';
import { navigate } from '../router';
import { fmtDate, taka } from '../utils';

export function buildComplaint(d) {
  const inc = INCIDENTS.find((i) => i.id === d.incident);
  const ev = EVIDENCE.filter((e) => d.evidence.includes(e.id)).map((e) => e.bn);
  return {
    title: inc.title, provider: d.provider, amount: taka(d.amount), date: fmtDate(d.dateTime), txn: d.txnId || 'TXN-DEMO-8K2P41 (নমুনা)',
    summary: d.description || 'বিবরণ দেওয়া হয়নি।', action: inc.action, evidence: ev,
  };
}
const toText = (c) => `${c.title}\n\nপ্রদানকারী: ${c.provider}\nতারিখ ও সময়: ${c.date}\nপরিমাণ: ${c.amount}\nTransaction ID: ${c.txn}\n\nঘটনার সারসংক্ষেপ:\n${c.summary}\n\nপ্রত্যাশিত পদক্ষেপ:\n${c.action}\n\nপ্রমাণের তালিকা:\n${c.evidence.length ? c.evidence.map((e, i) => `${i + 1}) ${e}`).join('\n') : '—'}\n\n— এই অভিযোগটি Jachai প্রস্তুত করেছে। জমা দেওয়ার আগে তথ্য যাচাই করুন।`;

export default function Preview() {
  const { draft: d, saveComplaint, setEmergency } = useStore();
  const [toast, setToast] = useState(null);
  const [saved, setSaved] = useState(null);
  if (!d.provider || !d.incident) return <EmptyState title="এখনো কোনো অভিযোগ তৈরি হয়নি" actions={<Button to="/complaint">অভিযোগ তৈরি করুন</Button>}>প্রথমে অভিযোগের তথ্য পূরণ করুন, তারপর প্রিভিউ এখানে দেখা যাবে।</EmptyState>;
  const c = buildComplaint(d);

  const copy = async () => {
    const text = toText(c);
    try { await navigator.clipboard.writeText(text); setToast({ k: 'success', m: 'অভিযোগটি কপি হয়েছে।' }); }
    catch {
      try { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); setToast(ok ? { k: 'success', m: 'অভিযোগটি কপি হয়েছে।' } : { k: 'error', m: 'কপি করা যায়নি। লেখাটি নির্বাচন করে ম্যানুয়ালি কপি করুন।' }); }
      catch { setToast({ k: 'error', m: 'কপি করা যায়নি। লেখাটি নির্বাচন করে ম্যানুয়ালি কপি করুন।' }); }
    }
  };
  const pdf = () => { try { window.print(); } catch { setToast({ k: 'error', m: 'প্রিন্ট ডায়ালগ খোলা যায়নি।' }); } };
  const save = () => { const id = saveComplaint({ title: c.title, provider: d.provider, amount: Number(d.amount), date: d.dateTime, txnId: d.txnId || 'TXN-DEMO-8K2P41' }); setSaved(id); };

  if (saved) return (
    <SuccessState title="অভিযোগ সংরক্ষিত হয়েছে" actions={<><Button to="/tracker" icon="route">অভিযোগ ট্র্যাকারে যান</Button><Button variant="ghost" to="/home">হোমে ফিরুন</Button></>}>
      আপনার অভিযোগ নম্বর <strong>{saved}</strong>। এটি শুধু এই ব্রাউজারে সংরক্ষিত — কোথাও জমা দেওয়া হয়নি (প্রোটোটাইপ)।
    </SuccessState>
  );

  return (
    <>
      {toast && <Banner kind={toast.k === 'success' ? 'ok' : 'error'} icon={toast.k === 'success' ? 'check' : 'alert'} role="status">{toast.m}</Banner>}
      <article className="doc print-area" aria-labelledby="doc-title">
        <p className="doc__meta">খসড়া · Jachai</p>
        <h2 id="doc-title">{c.title}</h2>
        <dl className="kv kv--list">
          <div><dt>প্রদানকারী</dt><dd>{c.provider}</dd></div><div><dt>তারিখ ও সময়</dt><dd>{c.date}</dd></div>
          <div><dt>পরিমাণ</dt><dd>{c.amount}</dd></div><div><dt>Transaction ID</dt><dd>{c.txn}</dd></div>
        </dl>
        <h3>ঘটনার সারসংক্ষেপ</h3><p>{c.summary}</p>
        <h3>প্রত্যাশিত পদক্ষেপ</h3><p>{c.action}</p>
        <h3>প্রমাণের তালিকা</h3>
        {c.evidence.length ? <ol>{c.evidence.map((e) => <li key={e}>{e}</li>)}</ol> : <p className="muted">কোনো প্রমাণ নির্বাচন করা হয়নি।</p>}
        <p className="doc__note">এই অভিযোগটি Jachai প্রস্তুত করেছে। জমা দেওয়ার আগে তথ্য যাচাই করুন।</p>
      </article>
      <div className="btnrow btnrow--stack no-print">
        <div className="btnrow"><Button variant="secondary" icon="copy" onClick={copy}>অভিযোগ কপি করুন</Button><Button variant="secondary" icon="download" onClick={pdf}>PDF ডাউনলোড করুন</Button></div>
        <Button variant="secondary" icon="phone" onClick={() => setEmergency(true)}>অফিসিয়াল সহায়তা খুলুন</Button>
        <Button onClick={save} icon="check">সংরক্ষণ করুন</Button>
        <Button variant="ghost" to="/complaint" onClick={() => navigate('/complaint')}>তথ্য সম্পাদনা করুন</Button>
      </div>
      <p className="proto no-print">“PDF ডাউনলোড” প্রিন্ট ডায়ালগ খোলে — সেখান থেকে “Save as PDF” বাছাই করুন।</p>
    </>
  );
}
