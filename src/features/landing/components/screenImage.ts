const BASE = `${import.meta.env.BASE_URL}screens/`;

export const screenImage = (name: string, sizes: string) => ({
  src: `${BASE}${name}.webp`,
  srcSet: `${BASE}${name}-270.webp 270w, ${BASE}${name}-400.webp 400w, ${BASE}${name}.webp 540w`,
  sizes,
});
