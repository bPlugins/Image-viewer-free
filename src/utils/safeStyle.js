// Hotspot colours and borders come from saved attributes. A value that could load
// a remote file is left out; everything else is passed through as before.
const LOADS_FILE = /\\|\/\*|(url|image|image-set|cross-fade|src|element)\s*\(/i;

export const safeStyle = (value) =>
  typeof value === "string" && LOADS_FILE.test(value) ? undefined : value;

export const safeBorder = ({ width, style, color } = {}) =>
  [width, style, color].map(safeStyle).join(" ");
