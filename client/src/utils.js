import { parseDay } from './api';

const PALETTE = [
  { fg: '#2563EB', bg: '#DBEAFE' }, { fg: '#7C3AED', bg: '#EDE9FE' }, { fg: '#059669', bg: '#D1FAE5' },
  { fg: '#D97706', bg: '#FEF3C7' }, { fg: '#DB2777', bg: '#FCE7F3' }, { fg: '#0891B2', bg: '#CFFAFE' },
];
const ICONS = ['📄', '🧪', '📖', '🧮', '💻', '📊'];

export function courseStyle(code = '') {
  let h = 0;
  for (const ch of code) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { ...PALETTE[h % PALETTE.length], icon: ICONS[h % PALETTE.length] };
}

export const pct = (t) => (t.status === 'Completed' ? 100 : Math.max(0, Math.min(100, t.progress || 0)));

export const shortDate = (s) => parseDay(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

export const monthDay = (s) => {
  const d = parseDay(s);
  return { m: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(), d: d.getDate() };
};

export const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

export const getReminder = () => ({
  on: localStorage.getItem('rem_on') !== '0',
  days: Number(localStorage.getItem('rem_days')) || 3,
});

export const setReminder = (on, days) => {
  localStorage.setItem('rem_on', on ? '1' : '0');
  localStorage.setItem('rem_days', String(days));
  window.dispatchEvent(new Event('reminders'));
};