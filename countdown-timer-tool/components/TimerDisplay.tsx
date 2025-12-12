import React, { useMemo } from 'react';

interface TimerDisplayProps {
  timeLeft: number;
  isFinished: boolean;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, isFinished }) => {
  const time = useMemo(() => {
    if (timeLeft <= 0 && !isFinished) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    // Convert ms to units
    const seconds = Math.floor((timeLeft / 1000) % 60);
    const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));

    return { days, hours, minutes, seconds };
  }, [timeLeft, isFinished]);

  if (isFinished) {
    return (
      <div className="w-full py-16 bg-brand-600 rounded-3xl shadow-lg text-center animate-pulse">
        <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-widest drop-shadow-sm">
          Time's Up!
        </h2>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
      <TimeUnit value={time.days} label="Days" />
      <TimeUnit value={time.hours} label="Hours" />
      <TimeUnit value={time.minutes} label="Minutes" />
      <TimeUnit value={time.seconds} label="Seconds" />
    </div>
  );
};

interface TimeUnitProps {
  value: number;
  label: string;
}

const TimeUnit: React.FC<TimeUnitProps> = ({ value, label }) => {
  // Format with leading zero
  const formattedValue = value < 10 ? `0${value}` : value.toString();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-8 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow">
      <span className="font-mono text-5xl md:text-7xl font-bold text-brand-600 tracking-tighter mb-2">
        {formattedValue}
      </span>
      <span className="text-xs md:text-sm uppercase tracking-wider font-semibold text-slate-400">
        {label}
      </span>
    </div>
  );
};

export default TimerDisplay;