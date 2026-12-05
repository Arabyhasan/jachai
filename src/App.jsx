import { useRoute } from './router';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Checker from './pages/Checker';
import Result from './pages/Result';
import Fee from './pages/Fee';
import Wizard from './pages/Wizard';
import Preview from './pages/Preview';
import Tracker from './pages/Tracker';
import { Learn, Article } from './pages/Learn';
import Dashboard from './pages/Dashboard';
import Support from './pages/Support';
import { ErrorState } from './components/States';
import Button from './components/Button';

export default function App() {
  const route = useRoute();
  if (route === '/') return <Landing />;
  let page; let title; let back = '/home'; let wide = false;
  if (route === '/home') { page = <Home />; back = null; }
  else if (route === '/check') { page = <Checker />; title = 'বার্তা যাচাই করুন'; }
  else if (route === '/result') { page = <Result />; title = 'যাচাইয়ের ফলাফল'; back = '/check'; }
  else if (route === '/fee') { page = <Fee />; title = 'ফি বা কর্তন বুঝুন'; }
  else if (route === '/complaint') { page = <Wizard />; title = 'অভিযোগ তৈরি করুন'; }
  else if (route === '/preview') { page = <Preview />; title = 'অভিযোগ প্রিভিউ'; back = '/complaint'; }
  else if (route === '/tracker') { page = <Tracker />; title = 'অভিযোগের অবস্থা'; }
  else if (route === '/learn') { page = <Learn />; title = 'নিরাপদ লেনদেন শিখুন'; }
  else if (route.startsWith('/learn/')) { page = <Article id={route.slice(7)} />; title = 'টিপস বিস্তারিত'; back = '/learn'; }
  else if (route === '/institution') { page = <Dashboard />; title = 'প্রতিষ্ঠানের ড্যাশবোর্ড'; wide = true; }
  else if (route === '/support') { page = <Support />; title = 'অফিসিয়াল সহায়তা'; }
  else { page = <ErrorState title="পাতাটি পাওয়া যায়নি" actions={<Button to="/home">হোমে যান</Button>}>এই ঠিকানায় কিছু নেই।</ErrorState>; title = ''; }
  return <Layout route={route} title={title} back={back} wide={wide}>{page}</Layout>;
}
