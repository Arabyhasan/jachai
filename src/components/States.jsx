import Icon from './Icon';

export function Banner({ kind = 'info', icon = 'info', children, role }) {
  return <div className={`banner banner--${kind}`} role={role}><Icon name={icon} size={22} /><div>{children}</div></div>;
}
const S = { success: ['check', 'সফল হয়েছে'], error: ['x', 'কিছু একটা ঠিক হয়নি'], empty: ['inbox', 'এখনো কিছু নেই'] };
function State({ kind, title, children, actions }) {
  return (
    <section className={`state state--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <span className="state__icon"><Icon name={S[kind][0]} size={40} /></span>
      <h2>{title || S[kind][1]}</h2>
      <div className="state__body">{children}</div>
      <div className="state__actions">{actions}</div>
    </section>
  );
}
export const SuccessState = (p) => <State kind="success" {...p} />;
export const ErrorState = (p) => <State kind="error" {...p} />;
export const EmptyState = (p) => <State kind="empty" {...p} />;
