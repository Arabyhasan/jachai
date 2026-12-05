import Icon from './Icon';
import Logo from './Logo';
import EmergencyModal from './EmergencyModal';
import { Link } from '../router';
import { useStore } from '../store';

const NAV = [
  { to: '/home', label: 'হোম', icon: 'home' },
  { to: '/check', label: 'যাচাই', icon: 'shield' },
  { to: '/complaint', label: 'অভিযোগ', icon: 'file' },
  { to: '/tracker', label: 'ট্র্যাকার', icon: 'route' },
  { to: '/learn', label: 'শিখুন', icon: 'book' },
];
const DESK = [...NAV.slice(0, 2), { to: '/fee', label: 'ফি বুঝুন' }, ...NAV.slice(2), { to: '/institution', label: 'প্রতিষ্ঠান' }];

export default function Layout({ route, title, back, children, wide }) {
  const { setEmergency } = useStore();
  const isActive = (to) => route === to || (to !== '/home' && route.startsWith(to + '/')) ||
    (to === '/complaint' && route === '/preview') || (to === '/check' && route === '/result');
  return (
    <div className="shell">
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>মূল অংশে যান</a>
      <header className="topbar">
        <div className="topbar__in">
          <Logo />
          <nav className="topnav" aria-label="প্রধান মেনু">
            {DESK.map((n) => <Link key={n.to} to={n.to} className={isActive(n.to) ? 'on' : ''} aria-current={isActive(n.to) ? 'page' : undefined}>{n.label}</Link>)}
          </nav>
          <button className="sos" onClick={() => setEmergency(true)}><Icon name="phone" size={18} /> <span>জরুরি সাহায্য</span></button>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={`page ${wide ? 'page--wide' : ''}`}>
        {(title || back) && (
          <div className="pagehead">
            {back && <Link to={back} className="backlink" aria-label="পিছনে যান"><Icon name="back" size={20} /></Link>}
            {title && <h1>{title}</h1>}
          </div>
        )}
        {children}
        <footer className="foot">Jachai · The Citadel’s Jesters · Aethermind 2026 · প্রোটোটাইপ — সব ডেটা সিমুলেটেড</footer>
      </main>
      <nav className="bottomnav" aria-label="নিচের মেনু">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} className={isActive(n.to) ? 'on' : ''} aria-current={isActive(n.to) ? 'page' : undefined}>
            <Icon name={n.icon} size={24} /><span>{n.label}</span>
          </Link>
        ))}
      </nav>
      <EmergencyModal />
    </div>
  );
}
