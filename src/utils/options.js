import { __ } from "@wordpress/i18n";

export const generalStyleTabs = [
  { name: "general", title: __("General", "image-viewer") },
];

export const targetShape = [
  { label: __("Rectangle", "image-viewer"), value: "rect" },
  { label: __("Circle", "image-viewer"), value: "circle" },
  // { label: __("Square", "image-viewer"), value: "square" },
  { label: __("Hexagon", "image-viewer"), value: "hexagon" },
  { label: __("Octagon", "image-viewer"), value: "octagon" },
];

export const zoomContainOpt = [
  { label: __("Null", "image-viewer"), value: "null" },
  { label: __("In Side", "image-viewer"), value: "inside" },
  { label: __("Out Side", "image-viewer"), value: "outside" },
];

//Top menu ThemePreview Option
export const themePreview = [
  {
    label: __("Zoom", "image-viewer"),
    value: "zoom",
    tooltip: __("Zoom", "image-viewer"),
  },
  {
    label: __("Magnify", "image-viewer"),
    value: "magnify",
    tooltip: __("Magnify", "image-viewer"),
  },
  {
    label: __("Map", "image-viewer"),
    value: "map",
    tooltip: __("Map", "image-viewer"),
  },
  {
    label: __("Pano or Rotation", "image-viewer"),
    value: "pano",
    tooltip: __("Pano or Rotation", "image-viewer"),
  },
];

//All Theme Style Options
export const viewerTypeOpt = [
  { label: __("Zoom", "image-viewer"), value: "zoom" },
  { label: __("Magnify", "image-viewer"), value: "magnify" },
  { label: __("Map", "image-viewer"), value: "map" },
  { label: __("Pano or Rotation", "image-viewer"), value: "pano" },
];
