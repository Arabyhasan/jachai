import Icon from './Icon';
const L = { high: ['উচ্চ ঝুঁকি', 'High risk', 'alert'], medium: ['মাঝারি ঝুঁকি', 'Medium risk', 'alert'], low: ['কম ঝুঁকি', 'Low risk', 'shield'] };
export default function RiskBadge({ level = 'high' }) {
  const [bn, en, icon] = L[level];
  return <span className={`badge badge--${level}`}><Icon name={icon} size={18} /><strong>{bn}</strong><span>{en}</span></span>;
}
