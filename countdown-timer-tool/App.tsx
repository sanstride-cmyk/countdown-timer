import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Timer, Clock, Play, Pause, RotateCcw, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import TimerDisplay from './components/TimerDisplay';
import AdSpace from './components/AdSpace';

// Helper to format date for input 'YYYY-MM-DDTHH:MM'
const getMinDateTime = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

const App: React.FC = () => {
  // State
  const [targetDateStr, setTargetDateStr] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Refs for interval and calculating drift
  const intervalRef = useRef<number | null>(null);
  const endTimeRef = useRef<number>(0);

  // Stop timer helper
  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleStart = () => {
    setError('');
    
    if (!targetDateStr) {
      setError('Please select a date and time.');
      return;
    }

    const target = new Date(targetDateStr).getTime();
    const now = Date.now();

    if (isNaN(target)) {
      setError('Invalid date selected.');
      return;
    }

    if (target <= now) {
      setError('Please select a future date and time.');
      return;
    }

    // Initialize Timer
    if (isPaused && timeLeft > 0) {
      // Resuming: Calculate new end time based on remaining duration
      endTimeRef.current = Date.now() + timeLeft;
    } else {
      // Fresh Start
      endTimeRef.current = target;
      setTimeLeft(target - now);
    }

    setIsActive(true);
    setIsPaused(false);
    setIsFinished(false);

    // Start Loop
    stopTimer();
    intervalRef.current = window.setInterval(() => {
      const currentTime = Date.now();
      const remaining = endTimeRef.current - currentTime;

      if (remaining <= 0) {
        stopTimer();
        setTimeLeft(0);
        setIsActive(false);
        setIsFinished(true);
      } else {
        setTimeLeft(remaining);
      }
    }, 100); // Check every 100ms for smoothness, though we display seconds
  };

  const handlePause = () => {
    if (!isActive || isFinished) return;
    stopTimer();
    setIsActive(false);
    setIsPaused(true);
  };

  const handleReset = () => {
    stopTimer();
    setIsActive(false);
    setIsPaused(false);
    setIsFinished(false);
    setTimeLeft(0);
    setError('');
    // Optionally clear input: setTargetDateStr('');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-white">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-3xl flex flex-col items-center">
        
        {/* Input Section */}
        <section className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 transition-all duration-300">
          <div className="flex flex-col md:flex-row gap-4 items-end md:items-center justify-center">
            
            <div className="w-full md:w-auto flex-grow">
              <label htmlFor="datetime" className="block text-sm font-medium text-slate-500 mb-1 ml-1">
                Select Target Date & Time
              </label>
              <div className="relative">
                <input
                  id="datetime"
                  type="datetime-local"
                  value={targetDateStr}
                  min={getMinDateTime()}
                  onChange={(e) => {
                    setTargetDateStr(e.target.value);
                    setError('');
                  }}
                  disabled={isActive && !isPaused}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-colors text-lg text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                />
              </div>
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              {!isActive ? (
                <button
                  onClick={handleStart}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-sm active:transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!targetDateStr}
                >
                  <Play size={20} fill="currentColor" />
                  {isPaused ? 'Resume' : 'Start'}
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-sm active:transform active:scale-95"
                >
                  <Pause size={20} fill="currentColor" />
                  Pause
                </button>
              )}

              <button
                onClick={handleReset}
                disabled={!isActive && !isPaused && !isFinished && !targetDateStr}
                className="flex-none flex items-center justify-center p-3 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
                aria-label="Reset Timer"
              >
                <RotateCcw size={24} />
              </button>
            </div>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm animate-fade-in">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
        </section>

        {/* Timer Display */}
        <section className="w-full mb-8">
          <TimerDisplay 
            timeLeft={timeLeft} 
            isFinished={isFinished} 
          />
        </section>

        {/* Ad Placeholder */}
        <AdSpace />

      </main>

      <Footer />
    </div>
  );
};

export default App;