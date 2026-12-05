import Icon from './Icon';
import { Link } from '../router';

export default function SafetyCard({ lesson, to, compact }) {
  return (
    <Link to={to || `/learn/${lesson.id}`} className={`safety-card ${compact ? 'safety-card--compact' : ''}`}>
      <span className="safety-card__icon"><Icon name={lesson.icon} size={26} /></span>
      <span className="safety-card__text"><strong>{lesson.title}</strong><span className="en">{lesson.en}</span>
        {!compact && <span className="safety-card__sum">{lesson.summary}</span>}</span>
      <Icon name="chev" size={20} className="safety-card__chev" />
    </Link>
  );
}
