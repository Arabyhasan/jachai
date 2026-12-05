import Icon from './Icon';
import { Link } from '../router';

export default function Logo({ to = '/home', light = false, size = 'md' }) {
  return (
    <Link to={to} className={`logo logo--${size} ${light ? 'logo--light' : ''}`} aria-label="Jachai — হোমে যান">
      <span className="logo__mark"><Icon name="shield" size={size === 'lg' ? 40 : 24} /></span>
      <span className="logo__word">Jachai<small>যাচাই</small></span>
    </Link>
  );
}
