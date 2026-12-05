// Simple rule-based, client-side "warning sign" detector. It calls no API and never
// states that a sender is a criminal — it only reports warning signs in the text.

const RULES = [
  { id: 'urgency', weight: 30,
    re: /বন্ধ হয়ে যাবে|ব্লক হয়ে|ব্লক করা হবে|সাসপেন্ড|ডিঅ্যাক্টিভ|এখনই|আজই|আজ রাতের মধ্যে|অবিলম্বে|\b(?:suspend(?:ed)?|blocked?|urgent(?:ly)?|immediately)\b/giu,
    title: 'অ্যাকাউন্ট বন্ধের জরুরি হুমকি', en: 'Urgent account-closure threat',
    desc: 'দ্রুত সিদ্ধান্ত নিতে বাধ্য করার জন্য “বন্ধ হয়ে যাবে” ধরনের চাপ তৈরি করা হয়েছে।' },
  { id: 'otp', weight: 40,
    re: /\botp\b|\bpin\b|ওটিপি|পিন নম্বর|পাসওয়ার্ড|\bpassword\b|ভেরিফিকেশন কোড/giu,
    title: 'OTP/PIN চাওয়া হয়েছে', en: 'OTP request',
    desc: 'অফিসিয়াল প্রদানকারী ফোনে বা বার্তায় আপনার OTP, PIN বা পাসওয়ার্ড চায় না।' },
  { id: 'phone', weight: 20,
    re: /(?:নম্বরে|নাম্বারে)\s*(?:এখনই\s*)?(?:কল|ফোন)|কল করুন|ফোন করুন|\b01[3-9]\d{8}\b/giu,
    title: 'অচেনা ফোন নম্বরে কল করতে বলা হয়েছে', en: 'Unknown phone number',
    desc: 'অফিসিয়াল অ্যাপ বা কার্ডের পেছনের হেল্পলাইন ব্যবহার করাই নিরাপদ।' },
  { id: 'link', weight: 25,
    re: /https?:\/\/\S+|www\.\S+|bit\.ly\S*|লিংকে ক্লিক|ক্লিক করুন/giu,
    title: 'সন্দেহজনক লিংক বা ক্লিক করার অনুরোধ', en: 'Suspicious link',
    desc: 'অজানা লিংকে ক্লিক না করে অফিসিয়াল অ্যাপ নিজে খুলুন।' },
  { id: 'prize', weight: 20,
    re: /পুরস্কার|জিতেছেন|লটারি|বোনাস পেয়েছেন|\b(?:prize|lottery)\b/giu,
    title: 'পুরস্কার বা বোনাসের লোভ', en: 'Prize or bonus lure',
    desc: 'অপ্রত্যাশিত পুরস্কারের কথা বলে তথ্য বা টাকা চাওয়া একটি পরিচিত কৌশল।' },
  { id: 'money', weight: 15,
    re: /টাকা পাঠান|সেন্ড মানি|চার্জ দিন|ফি দিন|রিফান্ডের জন্য|টাকা ফেরত পেতে/giu,
    title: 'টাকা পাঠাতে বলা হয়েছে', en: 'Request to send money',
    desc: 'আগে টাকা পাঠাতে বলা হলে অফিসিয়াল চ্যানেলে যাচাই করুন।' },
];

export const SENSITIVE_RE = /(?:\botp\b|\bpin\b|ওটিপি|পিন|পাসওয়ার্ড|password)\s*(?:[:=\-–]|is|হলো|হল)?\s*[0-9০-৯]{3,}/iu;
export const hasSensitiveValue = (t) => SENSITIVE_RE.test(t || '');

export function analyze(text) {
  const reasons = [];
  const ranges = [];
  let score = 0;
  for (const r of RULES) {
    const re = new RegExp(r.re.source, r.re.flags);
    let m; let hit = false;
    while ((m = re.exec(text)) !== null) {
      hit = true;
      ranges.push([m.index, m.index + m[0].length, r.id]);
      if (m[0].length === 0) re.lastIndex++;
    }
    if (hit) { score += r.weight; reasons.push({ id: r.id, title: r.title, en: r.en, desc: r.desc }); }
  }
  score = Math.min(100, score);
  const level = score >= 60 ? 'high' : score >= 30 ? 'medium' : 'low';
  return { level, score, reasons, segments: toSegments(text, ranges) };
}

function toSegments(text, ranges) {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const out = []; let pos = 0;
  for (const [s, e, id] of sorted) {
    if (s < pos) continue;
    if (s > pos) out.push({ t: text.slice(pos, s) });
    out.push({ t: text.slice(s, e), flag: id });
    pos = e;
  }
  if (pos < text.length) out.push({ t: text.slice(pos) });
  return out;
}
