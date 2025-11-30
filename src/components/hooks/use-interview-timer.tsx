
import { useState, useEffect } from "react";

export const useInterviewTimer = (
  isActive: boolean,
  maxSeconds: number = 300,
  onTimeout?: () => void
) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((s) => {
          if (s >= maxSeconds) {
            onTimeout?.();
            return s;
          }
          return s + 1;
        });
      }, 1000);
    } else {
      setSeconds(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, maxSeconds, onTimeout]);

  const formatTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  return { seconds, formattedTime: formatTime(seconds) };
};