// Hotspots saved by 1.0.12 and older are pixels, newer ones are percentages of the
// image. A pixel block is known by a value no percentage can have; the editor then
// marks every hotspot, so it stays a pixel block while being edited.
export const isPixelMaps = (maps = []) =>
  maps.some(
    (map) =>
      "px" === map?.unit ||
      [map?.top, map?.left, map?.width, map?.height].some((value) => value > 100),
  );
