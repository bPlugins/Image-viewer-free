// 500 is only block.json's placeholder, so it counts as empty. Empty lets the lens
// measure the image on screen and use its full size.
export const magnifySize = (value) => (500 === Number(value) ? "" : value || "");
