// Hotspot colours and borders come from saved attributes. A value that could load
// a remote file, or that is not text or a number, is left out.
const LOADS_FILE = /\\|\/\*|(url|image|image-set|cross-fade|src|element)\s*\(/i;

export const safeStyle = (value) =>
  "number" === typeof value || ("string" === typeof value && !LOADS_FILE.test(value)) ? value : undefined;

export const safeBorder = (border) =>
  [border?.width, border?.style, border?.color].map(safeStyle).join(" ");
