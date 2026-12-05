import Button from '../components/Button';
import { Banner } from '../components/States';

const channels = [
  { name: 'bKash', number: '16247', note: 'অফিসিয়াল bKash সহায়তা নম্বর।', href: 'https://www.bkash.com/en/page/security-tips' },
  { name: 'Rocket / Dutch-Bangla Bank', number: '16216', note: 'Rocket ও Dutch-Bangla Bank-এর অফিসিয়াল সহায়তা।', href: 'https://www.dutchbanglabank.com/rocket/faq.html' },
  { name: 'Nagad', number: null, note: 'নম্বরটি আপনার Nagad অ্যাপ বা অফিসিয়াল ওয়েবসাইটে নিশ্চিত করুন।', href: 'https://nagad.com.bd/' },
  { name: 'জাতীয় জরুরি সেবা', number: '999', note: 'শুধু শারীরিক জরুরি পরিস্থিতির জন্য; সাধারণ আর্থিক প্রতারণার সহায়তা নয়।', href: 'https://www.police.gov.bd/en/hot_line_number' },
];

export default function Support() {
  return (
    <>
      <Banner kind="warn" icon="alert">
        হেল্পলাইন তথ্য বদলাতে পারে। কল করার আগে প্রদানকারীর অফিসিয়াল অ্যাপ বা ওয়েবসাইটে নম্বরটি নিশ্চিত করুন।
        <span className="en">Helpline information may change. Confirm the number through the provider’s official app or website before calling.</span>
      </Banner>
      <section className="card">
        <h2>আপনার প্রদানকারী বেছে নিন</h2>
        <p className="muted">সন্দেহজনক বার্তায় দেওয়া কোনো নম্বরে কল করবেন না। নিচের অফিসিয়াল উৎসটি নিজে খুলে যাচাই করুন।</p>
        <div className="contacts">
          {channels.map((c) => (
            <div className="contact-card" key={c.name}>
              <div><strong>{c.name}</strong><p className="muted">{c.note}</p></div>
              {c.number ? <strong className="contact-card__number">{c.number}</strong> : <strong className="contact-card__number">অ্যাপে যাচাই করুন</strong>}
              <a className="btn btn--secondary" href={c.href} target="_blank" rel="noreferrer">অফিসিয়াল উৎস</a>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>নিরাপত্তা মনে রাখুন</h2>
        <ul>
          <li>কোনো PIN, OTP বা পাসওয়ার্ড শেয়ার করবেন না।</li>
          <li>প্রতারকের পাঠানো লিংক বা নম্বর ব্যবহার করবেন না।</li>
          <li>টাকা হারালে দ্রুত প্রদানকারীকে জানান এবং Transaction ID সংরক্ষণ করুন।</li>
        </ul>
      </section>
      <div className="btnrow"><Button variant="secondary" to="/complaint">অভিযোগ তৈরি করুন</Button><Button variant="ghost" to="/home">হোমে ফিরুন</Button></div>
      <p className="proto">এই পেজের ফলাফল ও অভিযোগ ব্যবস্থা প্রোটোটাইপ; কোনো কল বা অভিযোগ স্বয়ংক্রিয়ভাবে জমা হয় না।</p>
    </>
  );
}
