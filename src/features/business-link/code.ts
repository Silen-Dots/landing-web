const CODE = /^[0-9A-HJKMNP-TV-Z]{8}$/;

export const normalizeCode = (raw: string) => {
  const compact = raw
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/[IL]/g, "1")
    .replace(/O/g, "0");
  const code = compact.length === 10 && compact.startsWith("SD") ? compact.slice(2) : compact;
  return CODE.test(code) ? code : null;
};

export const displayCode = (code: string) => `SD-${code.slice(0, 4)}-${code.slice(4)}`;
