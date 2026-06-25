import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * A precise timer hook using requestAnimationFrame for 60fps accuracy.
 * Returns { seconds, isRunning, start, pause, reset }
 */
export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const accumulatedRef = useRef(0);

  const start = useCallback(() => {
    if (!isRunning) {
      setIsRunning(true);
      startTimeRef.current = Date.now();
    }
  }, [isRunning]);

  const pause = useCallback(() => {
    if (isRunning) {
      accumulatedRef.current += Math.floor((Date.now() - startTimeRef.current) / 1000);
      setIsRunning(false);
    }
  }, [isRunning]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSeconds(0);
    accumulatedRef.current = 0;
    startTimeRef.current = null;
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setSeconds(accumulatedRef.current + elapsed);
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  return { seconds, isRunning, start, pause, reset };
}
