// All data in this file is SIMULATED for the Aethermind 2026 prototype.

export const PROVIDERS = [
  { id: 'bKash', bn: 'বিকাশ' },
  { id: 'Nagad', bn: 'নগদ' },
  { id: 'Rocket', bn: 'রকেট' },
  { id: 'Bank', bn: 'ব্যাংক' },
  { id: 'MFI', bn: 'ক্ষুদ্রঋণ প্রতিষ্ঠান' },
];

export const CHECK_KINDS = [
  { id: 'sms', bn: 'SMS', hint: 'সন্দেহজনক SMS এখানে পেস্ট করুন' },
  { id: 'call', bn: 'ফোনকল', hint: 'ফোনে কী বলা হয়েছিল, সংক্ষেপে লিখুন' },
  { id: 'link', bn: 'লিংক', hint: 'সন্দেহজনক লিংক বা তার সঙ্গের বার্তা পেস্ট করুন (লিংকে ক্লিক করবেন না)' },
  { id: 'payment', bn: 'পেমেন্ট অনুরোধ', hint: 'টাকা চাওয়ার বার্তা বা অনুরোধের বিবরণ লিখুন' },
  { id: 'qr', bn: 'QR কোড', hint: 'QR কোডের সঙ্গে পাওয়া বার্তা বা নির্দেশনা লিখুন' },
];

export const SAMPLE_MESSAGE =
  'আপনার bKash অ্যাকাউন্ট আজ বন্ধ হয়ে যাবে। অ্যাকাউন্ট চালু রাখতে এই নম্বরে কল করুন এবং আপনার OTP প্রদান করুন।';

export const TRANSACTION_TYPES = ['Cash out', 'Send money', 'Payment', 'Mobile recharge', 'Cash in', 'Bill pay'];

export const INCIDENTS = [
  { id: 'call', bn: 'সন্দেহজনক ফোন', en: 'Suspicious phone call', title: 'সন্দেহজনক ফোনকল সম্পর্কে অভিযোগ', action: 'ফোনকলটির নম্বর যাচাই করে প্রয়োজনীয় ব্যবস্থা নেওয়া এবং আমার অ্যাকাউন্টের নিরাপত্তা নিশ্চিত করা।' },
  { id: 'sms', bn: 'সন্দেহজনক SMS', en: 'Suspicious SMS', title: 'সন্দেহজনক SMS সম্পর্কে অভিযোগ', action: 'বার্তাটি যাচাই করা এবং প্রয়োজনে প্রেরক নম্বরের বিরুদ্ধে ব্যবস্থা নেওয়া।' },
  { id: 'unauthorized', bn: 'অননুমোদিত লেনদেন', en: 'Unauthorised transaction', title: 'অননুমোদিত আর্থিক লেনদেন সম্পর্কে অভিযোগ', action: 'লেনদেনটি যাচাই করে প্রয়োজনীয় ব্যবস্থা নেওয়া এবং অভিযোগের অবস্থা আমাকে জানানো।' },
  { id: 'fee', bn: 'অপ্রত্যাশিত ফি', en: 'Unexpected fee', title: 'অপ্রত্যাশিত ফি কর্তন সম্পর্কে অভিযোগ', action: 'কর্তনের কারণ ও প্রযোজ্য চার্জ ব্যাখ্যা করা এবং অতিরিক্ত কর্তন হয়ে থাকলে তা সংশোধন করা।' },
  { id: 'support', bn: 'ভুয়া customer support', en: 'Fake customer support', title: 'ভুয়া customer support সম্পর্কে অভিযোগ', action: 'যোগাযোগকারী নম্বরটি যাচাই করা এবং অফিসিয়াল সাপোর্ট চ্যানেল সম্পর্কে আমাকে নিশ্চিত করা।' },
  { id: 'wrong', bn: 'ভুল নম্বরে টাকা পাঠানো', en: 'Sent money to wrong number', title: 'ভুল নম্বরে টাকা পাঠানো সম্পর্কে অভিযোগ', action: 'প্রাপক নম্বরের সঙ্গে যোগাযোগের মাধ্যমে টাকা ফেরত পাওয়ার প্রক্রিয়া শুরু করা।' },
];

export const EVIDENCE = [
  { id: 'screenshot', bn: 'SMS বা অ্যাপ নোটিফিকেশনের স্ক্রিনশট' },
  { id: 'confirm', bn: 'লেনদেনের নিশ্চিতকরণ বার্তা' },
  { id: 'calllog', bn: 'কলের নম্বর বা কল লগ' },
  { id: 'txn', bn: 'Transaction ID' },
  { id: 'receipt', bn: 'রসিদ বা অন্য কোনো ছবি' },
  { id: 'other', bn: 'অন্য কোনো প্রমাণ' },
];

export const STATUS_STEPS = [
  { bn: 'খসড়া তৈরি হয়েছে', en: 'Draft created' },
  { bn: 'জমা দেওয়ার জন্য প্রস্তুত', en: 'Ready to submit' },
  { bn: 'প্রদানকারীর কাছে জমা হয়েছে', en: 'Submitted to provider' },
  { bn: 'প্রদানকারী গ্রহণ করেছে', en: 'Provider acknowledged' },
  { bn: 'পর্যালোচনাধীন', en: 'Under review' },
  { bn: 'সমাধান বা উচ্চস্তরে প্রেরণ', en: 'Resolved or escalated' },
];

export const LESSONS = [
  { id: 'pin-otp', icon: 'lock', title: 'PIN বা OTP শেয়ার করবেন না', en: 'Never share your PIN or OTP',
    summary: 'PIN আর OTP আপনার টাকার চাবি।',
    why: 'বৈধ প্রদানকারী, ব্যাংক বা সাপোর্ট এজেন্ট ফোন, SMS বা চ্যাটে আপনার PIN বা OTP চায় না। কেউ চাইলে — সে যত জরুরি কথাই বলুক — থেমে যান।',
    dos: ['কল কেটে দিন', 'অফিসিয়াল অ্যাপ বা হেল্পলাইনে নিজে যোগাযোগ করুন', 'সন্দেহজনক বার্তা Jachai-তে যাচাই করুন'],
    donts: ['OTP বা PIN কাউকে বলবেন না', 'অচেনা নম্বরে কল ব্যাক করবেন না', 'স্ক্রিনশটে PIN/OTP দেখা গেলে তা পাঠাবেন না'] },
  { id: 'unknown-links', icon: 'link', title: 'অজানা লিংকে ক্লিক করবেন না', en: 'Don’t click unknown links',
    summary: 'একটি ভুয়া লিংকই আপনার অ্যাকাউন্টের তথ্য নিয়ে যেতে পারে।',
    why: 'প্রতারণামূলক লিংক দেখতে আসল ওয়েবসাইটের মতো হতে পারে। লিংকে ঢুকে তথ্য দিলে তা অন্যের হাতে যেতে পারে।',
    dos: ['অফিসিয়াল অ্যাপ বা ওয়েবসাইট নিজে খুলে দেখুন', 'লিংকের বানান ভালো করে দেখুন', 'সন্দেহ হলে লিংকটি Jachai-তে যাচাই করুন (ক্লিক না করে)'],
    donts: ['“পুরস্কার জিতেছেন” ধরনের লিংকে ক্লিক করবেন না', 'অজানা QR কোড স্ক্যান করবেন না', 'লিংকে ঢুকে কোনো কোড বা পাসওয়ার্ড দেবেন না'] },
  { id: 'urgency', icon: 'clock', title: 'জরুরি চাপের মধ্যে লেনদেন করবেন না', en: 'Don’t transact under urgent pressure',
    summary: '“এখনই করুন, নইলে বন্ধ হয়ে যাবে” — এটাই সবচেয়ে পুরোনো ফাঁদ।',
    why: 'প্রতারকরা আপনাকে ভাবার সময় দিতে চায় না। তাড়াহুড়ো করলে ভুল সিদ্ধান্ত নেওয়ার সম্ভাবনা বাড়ে।',
    dos: ['একটু থামুন, গভীর শ্বাস নিন', 'পরিবারের কারও সঙ্গে কথা বলুন', 'অফিসিয়াল চ্যানেলে নিজে ফোন করে নিশ্চিত হোন'],
    donts: ['চাপের মুখে টাকা পাঠাবেন না', 'অচেনা কারও নির্দেশে অ্যাপে কিছু করবেন না', 'সময়সীমার হুমকিকে বিশ্বাস করবেন না'] },
  { id: 'verify-number', icon: 'phone', title: 'টাকা পাঠানোর আগে নম্বর যাচাই করুন', en: 'Verify the recipient number before sending',
    summary: 'একটি ভুল সংখ্যা মানে ভুল মানুষের হাতে টাকা।',
    why: 'ভুল নম্বরে টাকা গেলে ফেরত পাওয়া কঠিন। পাঠানোর আগে নম্বর ও প্রাপকের নাম মিলিয়ে নিন।',
    dos: ['নম্বরটি দুইবার পড়ে দেখুন', 'বড় অঙ্কের আগে ছোট অঙ্ক পাঠিয়ে নিশ্চিত হোন', 'প্রাপককে অন্য মাধ্যমে জিজ্ঞেস করুন'],
    donts: ['মুখস্থ নম্বরের ওপর ভরসা করবেন না', 'অপরিচিতের দেওয়া নম্বরে সরাসরি টাকা পাঠাবেন না', 'নিশ্চিত না হয়ে “Send” চাপবেন না'] },
  { id: 'save-txn', icon: 'file', title: 'Transaction ID সংরক্ষণ করুন', en: 'Save your Transaction ID',
    summary: 'অভিযোগের সময় সবচেয়ে কাজের তথ্য এটিই।',
    why: 'Transaction ID থাকলে প্রদানকারী দ্রুত লেনদেনটি খুঁজে পায়। প্রতিটি লেনদেনের পর নিশ্চিতকরণ বার্তা সংরক্ষণ করুন।',
    dos: ['নিশ্চিতকরণ SMS মুছবেন না', 'গুরুত্বপূর্ণ লেনদেনের স্ক্রিনশট রাখুন (PIN/OTP ছাড়া)', 'ID-টি একটি নিরাপদ নোটে লিখে রাখুন'],
    donts: ['ID ছাড়া অভিযোগ করতে দেরি করবেন না', 'স্ক্রিনশটে ব্যক্তিগত কোড রাখবেন না', 'ID অচেনা কারও সঙ্গে শেয়ার করবেন না'] },
  { id: 'official-contact', icon: 'shield', title: 'দ্রুত অফিসিয়াল নম্বরে যোগাযোগ করুন', en: 'Contact the official number quickly',
    summary: 'সমস্যা হলে প্রথম ঘণ্টাই সবচেয়ে গুরুত্বপূর্ণ।',
    why: 'দ্রুত জানালে প্রদানকারী অ্যাকাউন্ট সুরক্ষিত করার সুযোগ পায়। শুধু অফিসিয়াল অ্যাপ, ওয়েবসাইট বা কার্ডের পেছনের নম্বর ব্যবহার করুন।',
    dos: ['অফিসিয়াল হেল্পলাইনে ফোন করুন', 'Jachai-তে অভিযোগ গুছিয়ে নিন', 'অভিযোগের নম্বর টুকে রাখুন'],
    donts: ['সোশ্যাল মিডিয়ায় পাওয়া “সাপোর্ট” নম্বরে ফোন করবেন না', 'অপেক্ষা করবেন না', 'অচেনা কাউকে অ্যাকাউন্টে প্রবেশ দেবেন না'] },
];

// Simulated list — users must confirm numbers from the provider's official app/website.
export const EMERGENCY_CHANNELS = [
  { name: 'bKash হেল্পলাইন', number: '16247' },
  { name: 'Nagad হেল্পলাইন', number: '16167' },
  { name: 'Rocket হেল্পলাইন', number: '16216' },
  { name: 'জাতীয় জরুরি সেবা', number: '999' },
];

export const SEED_COMPLAINT = {
  id: 'JCH-2026-0148',
  title: 'অননুমোদিত আর্থিক লেনদেন সম্পর্কে অভিযোগ',
  provider: 'bKash',
  amount: 5000,
  date: '2026-12-05T11:30',
  txnId: 'TXN-DEMO-8K2P41',
  stage: 4,
  seeded: true,
};

// ---- Institution dashboard (anonymized, simulated) ----
export const DASH = {
  total: 1284,
  sms: 512,
  calls: 341,
  fees: 197,
  avgMinutes: 6.5,
  weekly: [118, 132, 141, 155, 149, 176, 201, 212],
  status: [
    { id: 'submitted', bn: 'জমা হয়েছে', en: 'Submitted', pct: 22, color: '#1D3F72' },
    { id: 'ack', bn: 'গৃহীত', en: 'Acknowledged', pct: 26, color: '#0E9F7E' },
    { id: 'review', bn: 'পর্যালোচনাধীন', en: 'Under review', pct: 34, color: '#F59E0B' },
    { id: 'resolved', bn: 'সমাধান', en: 'Resolved', pct: 18, color: '#0A7A61' },
  ],
  phrases: [
    { text: '“আপনার OTP দিন”', n: 38 },
    { text: '“অ্যাকাউন্ট আজ বন্ধ হয়ে যাবে”', n: 31 },
    { text: '“আপনি পুরস্কার জিতেছেন”', n: 24 },
    { text: '“এই লিংকে ক্লিক করুন”', n: 19 },
    { text: '“কাস্টমার কেয়ার থেকে বলছি”', n: 15 },
  ],
  share: { all: 1, bKash: 0.46, Nagad: 0.24, Rocket: 0.08, Bank: 0.14, MFI: 0.08 },
};
