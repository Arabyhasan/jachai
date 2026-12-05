import Icon from './Icon';
import { Link } from '../router';

// variant: primary | secondary | ghost | danger. Pass `to` for navigation or `onClick` for actions.
export default function Button({ variant = 'primary', to, onClick, children, icon, loading, disabled, type = 'button', block, ...rest }) {
  const cls = `btn btn--${variant} ${block ? 'btn--block' : ''}`;
  const inner = (<>{loading ? <span className="spinner" aria-hidden="true" /> : icon ? <Icon name={icon} size={20} /> : null}<span>{children}</span></>);
  if (to && !disabled) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>{inner}</button>;
}
