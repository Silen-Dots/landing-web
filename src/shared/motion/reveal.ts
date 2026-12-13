import type { CSSProperties } from "react";

export type RevealVariant = "up" | "title" | "left" | "right" | "zoom" | "word";

export function reveal(index = 0, variant: RevealVariant = "up", style: CSSProperties = {}) {
  return {
    "data-reveal": variant,
    style: { ...style, "--i": index } as CSSProperties,
  };
}
