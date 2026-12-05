import type { CSSProperties } from "react";

const SCREEN_W = 1220;
const SCREEN_H = 2712;

export function onScreen(x: number, y: number, w?: number, h?: number): CSSProperties {
  return {
    left: `${(x / SCREEN_W) * 100}%`,
    top: `${(y / SCREEN_H) * 100}%`,
    ...(w === undefined ? {} : { width: `${(w / SCREEN_W) * 100}%` }),
    ...(h === undefined ? {} : { height: `${(h / SCREEN_H) * 100}%` }),
  };
}
