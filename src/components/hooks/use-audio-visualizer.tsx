
import { useState, useEffect } from "react";

export const useAudioVisualizer = (isActive: boolean, barCount: number = 32) => {
  const [levels, setLevels] = useState(new Array(barCount).fill(2));

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        setLevels(new Array(barCount).fill(0).map(() => Math.random() * 48 + 4));
      }, 60);
    } else {
      setLevels(new Array(barCount).fill(2));
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, barCount]);

  return levels;
};
