import Modal from './Modal';
import Button from './Button';
import Icon from './Icon';
import { Banner } from './States';
import { EMERGENCY_CHANNELS } from '../data';
import { useStore } from '../store';
import { navigate } from '../router';

export default function EmergencyModal() {
  const { emergency, setEmergency } = useStore();
  if (!emergency) return null;
  const close = () => setEmergency(false);
  return (
    <Modal title="জরুরি সহায়তা · Emergency help" onClose={close} tone="warn">
      <Banner kind="warn" icon="alert">সিমুলেটেড তালিকা। কল করার আগে প্রদানকারীর অফিসিয়াল অ্যাপ বা ওয়েবসাইট থেকে নম্বর নিশ্চিত করুন।</Banner>
      <ul className="contacts">
        {EMERGENCY_CHANNELS.map((c) => (
          <li key={c.name}><span>{c.name}</span><strong>{c.number ? <><Icon name="phone" size={16} /> {c.number}</> : 'অ্যাপে যাচাই করুন'}</strong></li>
        ))}
      </ul>
      <p className="muted">ব্যাংক বা MFI হলে কার্ডের পেছনের বা অফিসিয়াল অ্যাপের হেল্পলাইন ব্যবহার করুন।</p>
      <div className="stack">
        <Button onClick={() => { close(); navigate('/support'); }}>অফিসিয়াল সহায়তা খুলুন</Button>
        <Button variant="secondary" onClick={() => { close(); navigate('/complaint'); }}>অভিযোগ তৈরি করুন</Button>
        <Button variant="ghost" onClick={close}>বন্ধ করুন</Button>
      </div>
    </Modal>
  );
}
