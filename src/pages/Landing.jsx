import Logo from '../components/Logo';
import Button from '../components/Button';
import Icon from '../components/Icon';

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing__top"><Logo to="/" light /><Button variant="ghost" to="/institution" className="landing__inst">প্রতিষ্ঠানের জন্য</Button></header>
      <main id="main" tabIndex={-1} className="landing__hero">
        <div className="landing__copy">
          <p className="pill">SDG 1 · লক্ষ্য 1.4 · সিমুলেটেড প্রোটোটাইপ</p>
          <h1>আগে যাচাই, <br />পরে লেনদেন</h1>
          <p className="landing__en">Verify before you transact.</p>
          <p className="landing__problem">ভুয়া SMS, ফোনকল আর লিংকের ফাঁদে পড়ে অনেকেই টাকা হারান। তারপর কী করবেন, কাকে জানাবেন — বুঝতে না পেরে অভিযোগও ঠিকভাবে করা হয় না। Jachai সন্দেহজনক বার্তা যাচাই করে, ঘটনাকে গুছিয়ে অভিযোগে রূপ দেয় এবং সঠিক পথ দেখায়।</p>
          <div className="landing__cta">
            <Button to="/check" icon="shield">বার্তা যাচাই করুন</Button>
            <Button variant="secondary" to="/complaint" icon="file">অভিযোগ তৈরি করুন</Button>
          </div>
          <p className="notice"><Icon name="lock" size={20} /> Jachai কখনো আপনার PIN বা OTP চাইবে না।</p>
          <p className="landing__home"><a href="#/home">সরাসরি হোমে যান</a></p>
        </div>
        <aside className="landing__seal" aria-hidden="true">
          <div className="sample">
            <p className="sample__label">নমুনা বার্তা</p>
            <p>আপনার bKash অ্যাকাউন্ট <mark className="hl hl--urgency">আজ বন্ধ হয়ে যাবে</mark>। অ্যাকাউন্ট চালু রাখতে এই <mark className="hl hl--phone">নম্বরে কল</mark> করুন এবং আপনার <mark className="hl hl--otp">OTP</mark> প্রদান করুন।</p>
            <p className="sample__verdict"><Icon name="alert" size={18} /> উচ্চ ঝুঁকি · ৩টি সতর্কসংকেত</p>
          </div>
        </aside>
      </main>
      <footer className="landing__foot">The Citadel’s Jesters · Aethermind 2026 · প্রোটোটাইপ — কোনো আসল অ্যাকাউন্ট, PIN বা OTP ব্যবহার হয় না</footer>
    </div>
  );
}
