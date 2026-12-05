import { useEffect, useRef } from 'react';
import Icon from './Icon';

export default function Modal({ title, onClose, children, tone = 'default' }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal modal--${tone}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
        <button className="modal__close" onClick={onClose} aria-label="বন্ধ করুন"><Icon name="x" size={20} /></button>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}
