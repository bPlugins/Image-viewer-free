import Panzoom from "@panzoom/panzoom";
import { __ } from "@wordpress/i18n";
export const zoomInt = (zoom, elem, setPanZoom) => {
  const {disablePan, disableZoom,disableXAxis, disableYAxis,duration, startScale, step, panOnlyWhenZoomed, contain} = zoom;
  // block.json stores 'null' as the string "null" (a real `null` can't round-trip
  // through a serialized attribute), so translate it back for Panzoom here.
  const resolvedContain = !contain || contain === 'null' ? null : contain;
  if (!elem || !elem.parentElement) return;
  // One finger scrolls the page until the image is zoomed in, then it moves the image.
  // With both off the page always scrolls as usual.
  const touchActionFor = (scale) => {
    if (disableZoom && disablePan) return "auto";
    // Zooming in and out again with a wheel can end a tiny bit above 1.
    return disablePan || scale <= 1.001 ? "pan-y" : "none";
  };
  try {
    const pan = Panzoom(elem, {
      animate: false,
      canvas: false,

      // Changed by the events below.
      cursor: disableZoom ? "default" : "zoom-in",

      // Disable panning and zooming
      disablePan,
      disableZoom,

      // Pan only on the X or Y axes
      disableXAxis,
      disableYAxis,

      // Animation duration (ms)
      duration, // ok

      // CSS easing used for scale transition
      easing: "ease-in-out",

      // An array of elements to exclude
      exclude: [],

      // Or add the CSS class to element that should be excluded
      excludeClass: "panzoom-exclude",

      maxScale: 12,
      minScale: 0.125,

      // CSS overflow property
      overflow: "hidden",

      panOnlyWhenZoomed,
      pinchAndPan: true,
      relative: false,
      startX: 0,
      startY: 0,
      startScale, // ok
      step, // ok
      contain: resolvedContain,
      touchAction: touchActionFor(startScale || 1),
    });

    // ── Dynamic cursor: zoom-in → grab → grabbing ────────────────────────
    // The same cursor as in the editor.
    const updateCursor = (scale, isPanning) => {
      if (disableZoom && disablePan) return;
      if (isPanning) {
        elem.style.cursor = "grabbing";
      } else if (scale > 1 && !disablePan) {
        elem.style.cursor = "grab";
      } else if (!disableZoom) {
        elem.style.cursor = "zoom-in";
      } else {
        elem.style.cursor = "default";
      }
    };

    // Drag starts: grabbing
    let startPos;
    elem.addEventListener("panzoomstart", () => {
      startPos = pan.getPan();
      updateCursor(pan.getScale(), true);
    });

    // Drag or zoom ends: grab or zoom-in
    elem.addEventListener("panzoomend", (e) => {
      // The browser took the finger over to scroll the page, so the image goes back.
      if ("pointercancel" === e.detail?.originalEvent?.type && startPos) {
        pan.pan(startPos.x, startPos.y, { force: true });
      }
      updateCursor(pan.getScale(), false);
    });

    elem.addEventListener("panzoomchange", () => {
      const touchAction = touchActionFor(pan.getScale());
      if (elem.style.touchAction !== touchAction) pan.setOptions({ touchAction });
      if (!pan.isPanning?.()) {
        updateCursor(pan.getScale(), false);
      }
    });

    // Panzoom measures the image before its start scale is drawn, so a contained image
    // starts off centre. Placed again once it is drawn, also on an axis that is switched off.
    if (resolvedContain) {
      elem.addEventListener("panzoomzoom", () => pan.reset({ animate: false, disableXAxis: false, disableYAxis: false }), { once: true });
    }

    setPanZoom(pan);
    const parent = elem.parentElement;
    pan.parent = parent;
    if (disableZoom) return;
    // Panzoom's own wheel step is about 10% a notch, which felt slow.
    pan.onWheel = (e) => pan.zoomWithWheel(e, { step: (step || 0.3) * 2 });
    parent.addEventListener("wheel", pan.onWheel, { passive: false });

    // The same with the keyboard: + and - zoom, 0 resets, arrows move a zoomed image.
    const keys = {
      "+": () => pan.zoomIn(),
      "=": () => pan.zoomIn(),
      "-": () => pan.zoomOut(),
      0: () => pan.reset(),
    };
    const moves = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    pan.onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (keys[e.key]) {
        keys[e.key]();
      } else if (moves[e.key] && !disablePan && pan.getScale() > 1) {
        pan.pan(...moves[e.key], { relative: true });
      } else {
        return;
      }
      e.preventDefault();
    };
    parent.addEventListener("keydown", pan.onKey);
    parent.tabIndex = 0;
    parent.setAttribute("role", "group");
    parent.setAttribute("aria-label", __("Zoomable image. Plus and minus zoom, zero resets.", "image-viewer"));
  } catch (err) {
    console.warn("[ZoomImage] Panzoom init failed:", err.message);
  }
};

// An image from another website cannot be read by the viewer, so it goes through our proxy.
// The media library, a data URI and a blob are loaded directly.
const needsProxy = (url) => {
  if (/^(data|blob):/i.test(url)) return false;
  try {
    return new URL(url, window.location.href).origin !== window.location.origin;
  } catch (err) {
    return false;
  }
};

const proxyRequest = (url, panoSig) => {
  const { root, nonce } = window.BPIVB_REST;
  // With plain permalinks the address already has a "?".
  const address = new URL(`${root}bpivb/v1/image-proxy`, window.location.href);
  address.searchParams.set("url", url);

  // render.php signs the image of a published block. The editor has no signature and
  // sends the nonce. Never both: a cached page has an old nonce, and WordPress refuses it.
  if (panoSig) {
    address.searchParams.set("sig", panoSig);
    return fetch(address, { credentials: "same-origin" });
  }
  return fetch(address, { headers: { "X-WP-Nonce": nonce }, credentials: "same-origin" });
};

// The editor canvas is an iframe, but the viewer listens for the end of a drag on the outer page.
const FORWARDED_EVENTS = ["mousemove", "mouseup", "pointermove", "pointerup"];
const forwardEvent = (e) => document.dispatchEvent(new e.constructor(e.type, e));

/**
 * Builds the panorama viewer inside the container.
 *
 * Returns a clean-up function the caller must run. It destroys the viewer, and it also stops
 * a call whose image is still loading, which would otherwise add a second panorama later.
 */
export const pano = (container, url, autoRotate, rotateSpeed, hideControl, panoSig) => {
  if (!container) return undefined;
  container.innerHTML = "";

  let stale = false;
  let viewer = null;
  let blobUrl = "";
  const doc = container.ownerDocument;
  const inFrame = doc !== document;

  const teardown = () => {
    stale = true;
    if (inFrame) {
      FORWARDED_EVENTS.forEach((name) => doc.removeEventListener(name, forwardEvent));
    }
    try {
      viewer?.destroy();
    } catch (err) {
      // Already gone.
    }
    if (blobUrl) URL.revokeObjectURL(blobUrl);
  };

  if (!url) return teardown;

  const loadError = __("The panorama cannot be loaded", "image-viewer");
  // The library prints these texts as HTML, the button names as text.
  const asHtml = (text) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

  const build = (src) => {
    if (stale) return;

    import(/* webpackChunkName: "panorama" */ "./panoViewer")
      .then(({ createPanoViewer }) => {
        if (stale) return;
        viewer = createPanoViewer({
          container,
          src,
          autoRotate,
          rotateSpeed,
          hideControl,
          lang: {
            zoom: __("Zoom", "image-viewer"),
            zoomOut: __("Zoom out", "image-viewer"),
            zoomIn: __("Zoom in", "image-viewer"),
            fullscreen: __("Fullscreen", "image-viewer"),
            loading: asHtml(__("Loading...", "image-viewer")),
            loadError: asHtml(loadError),
            webglError: asHtml(__("Your browser does not seem to support WebGL", "image-viewer")),
          },
        });
      })
      .catch(() => {
        if (!stale) container.textContent = loadError;
      });
  };

  const buildFromBlob = (blob) => {
    if (stale) return;
    blobUrl = URL.createObjectURL(blob);
    build(blobUrl);
  };

  if (inFrame) {
    FORWARDED_EVENTS.forEach((name) => doc.addEventListener(name, forwardEvent, { passive: true }));
  }

  if (needsProxy(url)) {
    if (!window.BPIVB_REST) {
      build(url);
      return teardown;
    }
    proxyRequest(url, panoSig)
      .then((res) => {
        if (!res.ok) throw new Error("Image proxy request failed");
        return res.blob();
      })
      .then(buildFromBlob)
      // The proxy refused it (an unsupported format, a network error). It may still load directly.
      .catch(() => build(url));
    return teardown;
  }

  // The viewer reads the image as an untyped blob and browsers only draw SVG
  // with its MIME type, so an SVG (like the pattern placeholder) becomes a PNG.
  if (/^data:image\/svg\+xml/i.test(url) || /\.svg([?#]|$)/i.test(url)) {
    const svg = new Image();
    svg.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = svg.naturalWidth || 2048;
      canvas.height = svg.naturalHeight || 1024;
      canvas.getContext("2d").drawImage(svg, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((png) => (png ? buildFromBlob(png) : build(url)), "image/png");
    };
    svg.onerror = () => build(url);
    svg.src = url;
    return teardown;
  }

  build(url);
  return teardown;
};
