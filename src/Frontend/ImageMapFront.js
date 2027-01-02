import { useState } from "react";
import { __, sprintf } from "@wordpress/i18n";
import { isPixelMaps } from "../utils/mapUnit";
import { safeLink } from "../utils/safeLink";
import { safeBorder, safeStyle } from "../utils/safeStyle";

// Visually hides the map areas' description text from sighted users while
// keeping it in the DOM (not display:none, which most screen readers skip)
// so aria-describedby can reliably reach it regardless of the active theme's
// own CSS (no dependency on a theme shipping .screen-reader-text). The same
// element doubles as the visible tooltip below — it just gets unhidden and
// positioned instead of staying clipped.
const visuallyHiddenStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0,0,0,0)",
  whiteSpace: "nowrap",
  border: 0,
};

const tooltipStyle = {
  // The areas are measured from the left, also on right-to-left pages.
  direction: "ltr",
  position: "absolute",
  left: 0,
  width: "100%",
  display: "flex",
  transform: "translateY(-100%) translateY(-6px)",
  zIndex: 30,
  pointerEvents: "none",
};
const tooltipTextStyle = {
  flex: "none",
  boxSizing: "border-box",
  maxWidth: "100%",
  background: "rgba(0,0,0,0.85)",
  color: "#fff",
  padding: "4px 8px",
  borderRadius: "4px",
  fontSize: "12px",
  lineHeight: 1.4,
  overflowWrap: "anywhere",
};

// top/left/width/height are percentages (0-100) of the image's rendered
// box (see ResizableDragable.js for why). Clamp so a hotspot never renders
// outside the image. Old pixel hotspots are drawn as saved, and the layer they
// sit in cuts off what is outside the image.
const clampBox = ({ top, left, width, height }) => {
  const w = Math.min(Math.max(width, 0), 100);
  const h = Math.min(Math.max(height, 0), 100);
  const l = Math.min(Math.max(left, 0), 100 - w);
  const t = Math.min(Math.max(top, 0), 100 - h);
  return { top: t, left: l, width: w, height: h };
};

const textOf = (title) => (typeof title === "string" ? title : "");

const ImageMapFront = ({ attributes, clientId }) => {
  // clientId is unique on the page, also when one viewer is shown twice.
  const { maps, img } = attributes;
  // Tracks which hotspot is hovered/focused so its tooltip can be shown
  // instantly via React state — the native `title` attribute only shows
  // after the browser's own ~1s hover delay, which is what this replaces.
  const [activeIndex, setActiveIndex] = useState(null);
  const pixel = isPixelMaps(maps);
  const unit = pixel ? "px" : "%";
  const boxOf = pixel ? (map) => map : clampBox;
  // Where a title may start: an old pixel area can lie outside the image.
  const withinImage = (offset) => `clamp(0px, ${offset}${unit}, 100%)`;

  const getShapeStyle = (shape) => {
    switch (shape) {
      case "circle":
        return { clipPath: "circle(50% at 50% 50%)" };
      case "rect":
        return { borderRadius: "0" };
      case "hexagon":
        return {
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        };
      case "octagon":
        return {
          clipPath:
            "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
        };
      default:
        return {};
    }
  };

  // Hotspot markers: a small pulsing dot at each area's center, shown only when
  // "Show Map Area On Frontend" is off. Without it, a visitor has no visual cue a
  // hotspot exists until they stumble onto it by randomly hovering the image; when
  // mapShow is on, the colored area already serves that purpose, so this is skipped.
  const markers = maps.map((map, index) => {
    const { mapShow } = map;
    if (mapShow) return null;
    const { top, left, width, height } = boxOf(map);
    return (
      <span
        key={"marker-" + index}
        className="bpivbMapMarker"
        style={{
          top: `calc(${top}${unit} + ${height / 2}${unit})`,
          left: `calc(${left}${unit} + ${width / 2}${unit})`,
        }}
      >
        <span className="bpivbMapMarkerPulse"></span>
        <span className="bpivbMapMarkerDot"></span>
      </span>
    );
  });

  return (
    <div className="bpivbImageMap" style={{ position: "relative" }}>
      <img src={img?.url} alt={img?.alt || img?.title || ""} />

      {/* CLICKABLE HOTSPOT — an absolutely-positioned link sized/positioned
          in percentages, so it scales with the responsive image instead of
          drifting out of place (the previous <map>/<area> approach used
          fixed-pixel coords, which browsers do NOT rescale for a CSS-resized
          image — verified: a hotspot positioned in the editor at one width
          landed on the wrong part of the image at any other width, most
          visibly on mobile). Doubles as the visible colored overlay when
          "Show Map Area On Frontend" is on; transparent otherwise. */}
      <div className="bpivbMapLayer">
        {maps.map((map, index) => {
          const { link, target, mapColor, mapBorder, shape, mapShow } = map;
          const title = textOf(map.title);
          const { top, left, width, height } = boxOf(map);
          const href = safeLink(link);
          const descId = `bpivb-map-area-desc-${clientId}-${index}`;
          return (
            <a
              key={"hotspot-" + index}
              className="bpivbMapArea"
              href={href}
              target={target === "_blank" ? "_blank" : undefined}
              rel={target === "_blank" ? "noopener noreferrer" : undefined}
              aria-label={title || (href ? sprintf(/* translators: %d: number of the map area. */ __("Map area %d", "image-viewer"), index + 1) : undefined)}
              aria-describedby={title ? descId : undefined}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              style={{
                position: "absolute",
                top: top + unit,
                left: left + unit,
                width: width + unit,
                height: height + unit,
                display: "block",
                zIndex: 20,
                background: mapShow ? safeStyle(mapColor) : "transparent",
                border: mapShow ? safeBorder(mapBorder) : "none",
                // The shape also sets where a visitor can click, when the area is hidden too.
                ...getShapeStyle(shape),
              }}
            ></a>
          );
        })}
        {pixel && markers}
      </div>
      {/* A percentage area is always inside the image, so its dot may reach over the edge. */}
      {!pixel && markers}

      {/* Tooltip / aria-describedby text — kept in the DOM regardless of
          hover state so screen readers can always reach it. Visually
          hidden by default; shown instantly (no native title delay) when
          its hotspot is hovered or focused. */}
      {maps.map((map, index) => {
        const title = textOf(map.title);
        if (!title) return null;
        const { top, left } = boxOf(map);
        const isActive = activeIndex === index;
        return (
          <span
            key={"area-desc-" + index}
            id={`bpivb-map-area-desc-${clientId}-${index}`}
            role="tooltip"
            style={isActive ? { ...tooltipStyle, top: withinImage(top) } : visuallyHiddenStyle}
          >
            {/* Gives way when the title needs its room, so the title ends inside the image. */}
            {isActive && <span style={{ flex: `0 1 ${withinImage(left)}` }}></span>}
            <span dir="auto" style={isActive ? tooltipTextStyle : undefined}>{title}</span>
          </span>
        );
      })}
    </div>
  );
};

export default ImageMapFront;
