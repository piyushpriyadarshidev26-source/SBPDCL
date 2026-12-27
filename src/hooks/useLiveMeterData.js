import { useEffect, useMemo, useState } from 'react';

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const initialLoad = 1.82;

export function useLiveMeterData() {
  const [load, setLoad] = useState(initialLoad);
  const [balance, setBalance] = useState(1482.5);
  const [todayUnits, setTodayUnits] = useState(8.42);
  const [todayCost, setTodayCost] = useState(67.36);
  const [series, setSeries] = useState(() => Array.from({ length: 24 }, (_, i) => ({ time: `${String(i).padStart(2,'0')}:00`, kw: +(0.55 + Math.random() * 1.9).toFixed(2) })));
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', title: 'Voltage spike detected', detail: '252 V · Today, 02:14 PM', time: '2m ago' },
    { id: 2, type: 'success', title: 'Daily budget on track', detail: '₹50 daily target · 84% used', time: '18m ago' },
    { id: 3, type: 'info', title: 'Scheduled maintenance', detail: 'Patna Sector-4 · Tomorrow, 10 AM', time: '1h ago' },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLoad(prev => clamp(prev + (Math.random() - 0.49) * 0.42, 0.45, 4.8));
      setTodayUnits(v => +(v + 0.0015 + Math.random() * 0.002).toFixed(3));
      setTodayCost(v => +(v + 0.012 + Math.random() * 0.018).toFixed(2));
      setBalance(v => Math.max(0, +(v - 0.012 - Math.random() * 0.018).toFixed(2)));
      setSeries(prev => {
        const next = [...prev.slice(1), { time: new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', hour12:false }), kw: +(clamp(load + (Math.random() - 0.5) * 0.7, 0.3, 4.8)).toFixed(2) }];
        return next;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [load]);

  const daysRemaining = useMemo(() => Math.max(0, Math.floor(balance / Math.max(1, todayCost / 8))), [balance, todayCost]);
  return { load, balance, todayUnits, todayCost, series, alerts, daysRemaining };
}
