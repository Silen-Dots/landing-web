import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersStill } from "@/shared/motion";

export function useStepper(durations: number[]) {
  const last = durations.length - 1;
  const still = usePrefersStill();
  const [picked, setPicked] = useState<number | null>(null);
  const step = picked ?? (still ? last : 0);
  const [run, setRun] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (still) return;
    timer.current = window.setTimeout(() => setPicked((step + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(timer.current);
  }, [still, step, run, durations]);

  const go = useCallback((s: number) => {
    setPicked(s);
    setRun((r) => r + 1);
  }, []);

  return { step, go, still, run };
}
