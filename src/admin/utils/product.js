import { __ } from '@wordpress/i18n';

// Plans shown on the Pricing and Feature Comparison pages. The build gives them to the shared pages
// in place of the plan request, see scripts/local-product-loader.js.
export default () => ({
  "id": "21722",
  "plans": [
    {
      "id": "36242",
      "name": "free",
      "title": "Free",
      "features": [
        {
          "title": __("4 Image Viewer Modes (Zoom, Magnify, Map, 360°)", "image-viewer")
        },
        {
          "title": __("Advanced Zoom & Pan Controls", "image-viewer")
        },
        {
          "title": __("Custom Magnify Speed & Timeout", "image-viewer")
        },
        {
          "title": __("Interactive Image Map Hotspots", "image-viewer")
        },
        {
          "title": __("Smooth Image Rotation Options", "image-viewer")
        },
        {
          "title": __("Responsive & Touch-Friendly View", "image-viewer")
        },
        {
          "title": __("Works with popular WP Themes", "image-viewer")
        },
        {
          "title": __("Lightweight & Optimized Performance", "image-viewer")
        }
      ]
    },
    {
      "id": "36243",
      "name": "pro",
      "title": "Pro",
      "pricing": [
        {
          "licenses": 1,
          "lifetime": 29
        },
        {
          "licenses": 3,
          "lifetime": 79
        },
        {
          "licenses": null,
          "lifetime": 199
        }
      ],
      "features": [
        {
          "title": __("4 Image Viewer Modes (Zoom, Magnify, Map, 360°)", "image-viewer")
        },
        {
          "title": __("Advanced Zoom & Pan Controls", "image-viewer")
        },
        {
          "title": __("Custom Magnify Speed & Timeout", "image-viewer")
        },
        {
          "title": __("Interactive Image Map Hotspots", "image-viewer")
        },
        {
          "title": __("Smooth Image Rotation Options", "image-viewer")
        },
        {
          "title": __("Responsive & Touch-Friendly View", "image-viewer")
        },
        {
          "title": __("Works with popular WP Themes", "image-viewer")
        },
        {
          "title": __("Lightweight & Optimized Performance", "image-viewer")
        },
        {
          "title": __("9 Premium Image Viewer Styles", "image-viewer")
        },
        {
          "title": __("Pro Viewer Layouts", "image-viewer")
        },
        {
          "title": __("Padding & Spacing Controls", "image-viewer")
        },
        {
          "title": __("Advanced Typography Controls", "image-viewer")
        },
        {
          "title": __("Zoom & Pan Viewer Style with Toolbar", "image-viewer")
        },
        {
          "title": __("Rotate, Flip & Adjust Images", "image-viewer")
        },
        {
          "title": __("Creative Image Masking Effects", "image-viewer")
        },
        {
          "title": __("Before/After Image Comparison", "image-viewer")
        },
        {
          "title": __("Device-Based Image Viewport", "image-viewer")
        },
        {
          "title": __("Multi-Image Overlay Layers", "image-viewer")
        },
        {
          "title": __("Numbered Hotspot Annotation Style", "image-viewer")
        },
        {
          "title": __("Aspect Ratio & Object-Fit Control", "image-viewer")
        }
      ]
    }
  ]
});
