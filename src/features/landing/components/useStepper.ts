import { useCallback, useEffect, useRef, useState } from "react";
import { prefersMotion } from "@/shared/motion/prefersMotion";

export function useStepper(durations: number[]) {
  const last = durations.length - 1;
  const [still] = useState(() => !prefersMotion());
  const [step, setStep] = useState(still ? last : 0);
  const [run, setRun] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (still) return;
    timer.current = window.setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(timer.current);
  }, [still, step, run, durations]);

  const go = useCallback((s: number) => {
    setStep(s);
    setRun((r) => r + 1);
  }, []);

  return { step, go, still, run };
}
