import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** The current time, refreshed every `intervalMs` while `active`, and right away when the app comes back. */
export function useNow(active: boolean, intervalMs = 500): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    const sub = AppState.addEventListener('change', () => setNow(Date.now()));
    return () => {
      clearInterval(id);
      sub.remove();
    };
  }, [active, intervalMs]);
  return now;
}
