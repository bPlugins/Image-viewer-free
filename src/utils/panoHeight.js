// A panorama has no height of its own, so a percentage or an empty value would show nothing.
export const panoHeight = (height) =>
  /^\d*\.?\d+[a-z]+$/i.test(height) && parseFloat(height) > 0 ? height : "320px";
