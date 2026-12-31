// 500 by 500, saved as numbers, is only block.json's placeholder, so that pair counts as
// empty: the lens then measures the image itself. Typed sizes are saved as text and kept.
export const magnifySizes = (width, height) =>
  500 === width && 500 === height ? ["", ""] : [width || "", height || ""];
