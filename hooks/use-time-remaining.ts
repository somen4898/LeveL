"use client";

import { useState, useEffect } from "react";

interface TimeRemaining {
  hours: number;
  minutes: number;
}

export function useTimeRemaining(): TimeRemaining {
  const [remaining, setRemaining] = useState<TimeRemaining>(compute);

  useEffect(() => {
    const interval = setInterval(() => setRemaining(compute()), 60_000);
    return () => clearInterval(interval);
  }, []);

  return remaining;
}

function compute(): TimeRemaining {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 0, 0);
  const ms = Math.max(0, endOfDay.getTime() - now.getTime());
  return {
    hours: Math.floor(ms / (1000 * 60 * 60)),
    minutes: Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60)),
  };
}
