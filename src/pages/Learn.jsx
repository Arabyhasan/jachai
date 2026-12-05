import SafetyCard from '../components/SafetyCard';
import Button from '../components/Button';
import Icon from '../components/Icon';
import { ErrorState } from '../components/States';
import { LESSONS } from '../data';

export function Learn() {
  return (
    <>
      <p className="lead">ছোট ছোট অভ্যাস, বড় সুরক্ষা। একটি কার্ড খুলে বিস্তারিত পড়ুন।</p>
      <div className="grid-cards">{LESSONS.map((l) => <SafetyCard key={l.id} lesson={l} />)}</div>
    </>
  );
}

export function Article({ id }) {
  const i = LESSONS.findIndex((l) => l.id === id);
  if (i < 0) return <ErrorState title="পাঠটি পাওয়া যায়নি" actions={<Button to="/learn">সব পাঠ দেখুন</Button>}>লিংকটি ঠিক নয়।</ErrorState>;
  const l = LESSONS[i]; const prev = LESSONS[i - 1]; const next = LESSONS[i + 1];
  return (
    <article className="article">
      <header className="article__hero"><span className="safety-card__icon"><Icon name={l.icon} size={34} /></span><h2>{l.title}</h2><p className="en">{l.en}</p></header>
      <p className="lead">{l.why}</p>
      <div className="two">
        <section className="card card--ok"><h3><Icon name="check" size={20} /> কী করবেন</h3><ul>{l.dos.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="card card--no"><h3><Icon name="x" size={20} /> কী করবেন না</h3><ul>{l.donts.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>
      <div className="btnrow btnrow--stack">
        <Button to="/check" icon="shield">একটি বার্তা যাচাই করুন</Button>
        <div className="btnrow">{prev && <Button variant="secondary" to={`/learn/${prev.id}`}>আগের পাঠ</Button>}{next && <Button variant="secondary" to={`/learn/${next.id}`}>পরের পাঠ</Button>}</div>
        <Button variant="ghost" to="/learn">সব পাঠ</Button>
      </div>
    </article>
  );
}
