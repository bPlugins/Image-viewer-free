import { EquirectangularAdapter, Viewer } from "@photo-sphere-viewer/core";
import { AutorotatePlugin } from "@photo-sphere-viewer/autorotate-plugin";

// The library takes an image that is not 2:1 for a part of a panorama and leaves the rest
// black. This block has always wrapped the whole image around, whatever its shape.
class WholeImageAdapter extends EquirectangularAdapter {
  async loadTexture(...args) {
    const loaded = await super.loadTexture(...args);
    const width = loaded.panoData.croppedWidth;
    const height = width / 2;
    loaded.panoData = {
      ...loaded.panoData,
      fullWidth: width,
      fullHeight: height,
      croppedWidth: width,
      croppedHeight: height,
      croppedX: 0,
      croppedY: 0,
    };
    return loaded;
  }
}

// Loaded on demand from pano() so the other viewer modes don't carry three.js.
export const createPanoViewer = ({ container, src, autoRotate: rotates, rotateSpeed, hideControl, lang }) => {
  const autoRotate = rotates && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const viewer = new Viewer({
    container,
    adapter: [WholeImageAdapter, { useXmpData: false }],
    panorama: src,
    // The old viewer opened a quarter turn to the left of the image centre.
    // Keep that so saved blocks open on the same view.
    defaultYaw: "-90deg",
    navbar: hideControl ? false : ["zoom", "fullscreen"],
    lang,
    plugins: autoRotate
      ? [
          AutorotatePlugin.withConfig({
            // rotateSpeed was the old viewer's speed unit, which is one turn
            // per minute per step. Negative turns the other way.
            autorotateSpeed: `${Number(rotateSpeed) || 0}rpm`,
            // Resume 5s after the visitor stops dragging, like before.
            autostartDelay: 5000,
            autostartOnIdle: true,
          }),
        ]
      : [],
  });

  // Start rotating as soon as the image shows, not after the idle delay.
  if (autoRotate) {
    viewer.addEventListener("ready", () => viewer.getPlugin(AutorotatePlugin)?.start(), { once: true });
  }

  return viewer;
};
