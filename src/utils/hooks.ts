import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Re-renders periodically so countdowns stay fresh. */
export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

/** requestAnimationFrame loop; callback receives dt in seconds (clamped). */
export function useAnimationFrame(cb: (dt: number) => void, running: boolean) {
  // Keep a continuous clock when a simulation re-renders after every sample.
  const latest = useRef(cb);
  useLayoutEffect(() => { latest.current = cb; }, [cb]);
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000));
      last = t;
      latest.current(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running]);
}
