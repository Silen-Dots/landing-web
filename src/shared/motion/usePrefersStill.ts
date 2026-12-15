import { useSyncExternalStore } from "react";
import { prefersMotion } from "./prefersMotion";

const subscribe = () => () => {};

export const usePrefersStill = () =>
  useSyncExternalStore(
    subscribe,
    () => !prefersMotion(),
    () => false,
  );
