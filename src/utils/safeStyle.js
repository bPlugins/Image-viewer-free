// Hotspot colours and borders come from saved attributes. A value that could load
// a remote file, or that is not text or a number, is left out.
const LOADS_FILE = /\\|\/\*|(url|image|image-set|cross-fade|src|element)\s*\(/i;

export const safeStyle = (value) =>
  "number" === typeof value || ("string" === typeof value && !LOADS_FILE.test(value)) ? value : undefined;

// A wider border would cover the page around the image.
const MAX_BORDER = "100px";
const safeWidth = (width) =>
  /^(thin|medium|thick)$/i.test(width) ? width : safeStyle(width) && `min(${width}, ${MAX_BORDER})`;

// The border control leaves the style out when only a colour is picked after a reset.
export const safeBorder = (border) => {
  const { width, style, color } = border || {};
  return (!width && !color) || 0 === parseFloat(width)
    ? "none"
    : // Always with a width, so a second one in the style or colour makes the border invalid.
      [safeWidth(width) || "medium", safeStyle(style) || "solid", safeStyle(color)].filter(Boolean).join(" ");
};
