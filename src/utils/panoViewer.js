import { Viewer } from "@photo-sphere-viewer/core";
import { AutorotatePlugin } from "@photo-sphere-viewer/autorotate-plugin";

// Loaded on demand from pano() so the other viewer modes don't carry three.js.
export const createPanoViewer = ({ container, src, autoRotate, rotateSpeed, hideControl, lang }) => {
  const viewer = new Viewer({
    container,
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
