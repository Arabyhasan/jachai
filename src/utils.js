export const taka = (n) => `৳${Number(n || 0).toLocaleString('en-US')}`;
export function fmtDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v;
  const p = (x) => String(x).padStart(2, '0');
  const time = String(v).includes('T') ? `, ${p(d.getHours())}:${p(d.getMinutes())}` : '';
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}${time}`;
}
