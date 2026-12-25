import { useEffect, useState } from 'react';

interface CountdownProps {
  targetDate: string;
  compact?: boolean;
}

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };
const initialTime: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
const timeUnits: (keyof TimeLeft)[] = ['days', 'hours', 'minutes', 'seconds'];
const labels: Record<keyof TimeLeft, string> = {
  days: 'Hari',
  hours: 'Jam',
  minutes: 'Menit',
  seconds: 'Detik',
};

function getTimeLeft(targetDate: string): TimeLeft {
  const targetTime = new Date(targetDate).getTime();
  if (!Number.isFinite(targetTime)) return initialTime;

  const remaining = Math.max(targetTime - Date.now(), 0);
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60,
  };
}

export default function Countdown({ targetDate, compact = false }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetDate));
  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(targetDate));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [targetDate]);

  const content = (
    <div
      className={compact ? 'hero-countdown-grid' : 'countdown-grid'}
      role="timer"
      aria-label="Hitung mundur menuju hari pernikahan"
    >
      {timeUnits.map((unit) => (
        <div className={compact ? 'hero-countdown-item' : 'countdown-item'} key={unit}>
          <span>{timeLeft[unit].toString().padStart(2, '0')}</span>
          <p>{labels[unit]}</p>
        </div>
      ))}
    </div>
  );

  if (compact) return content;
  return (
    <section className="content-section countdown-section">
      <p className="eyebrow">Save the date</p>
      <h2>Menuju Hari Bahagia</h2>
      {content}
    </section>
  );
}
