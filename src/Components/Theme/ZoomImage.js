import { __ } from "@wordpress/i18n";
import { useEffect, useRef, useState } from "react";
import { zoomInt } from "../../utils/functions";

const ZoomImage = ({ attributes }) => {
  const { zoom, img, viewerType } = attributes;
  const {
    disablePan = false,
    disableZoom = false,
    disableXAxis = false,
    disableYAxis = false,
    startScale = 1,
    step = 0.3,
    panOnlyWhenZoomed = false,
    contain = 'null',
  } = zoom || {};

  const panZoomRef = useRef(null);
  const wrapperRef = useRef(null);
  const outerRef = useRef(null);

  // null = not yet detected, true = editor iframe, false = frontend
  const [isEditor, setIsEditor] = useState(null);

  // Refs for editor native zoom/pan (avoids re-renders during interaction)
  const scaleRef = useRef(startScale || 1);
  const posRef = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // ── 1. Detect editor vs frontend (apiVersion 2 & 3 compatible) ─────────────
  useEffect(() => {
    const elem = wrapperRef.current;
    if (!elem) return;

    // apiVersion 2: the block sits in the admin page, ownerDocument === window.document
    // apiVersion 3: the block sits in an iframe, ownerDocument !== window.document
    const isWpEditor =
      elem.ownerDocument !== window.document || // apiVersion 3 iframe
      !!window?.wp?.blockEditor; // apiVersion 2 fallback

    setIsEditor(isWpEditor);
  }, []);

  // ── 2. Frontend: Panzoom (works fine outside iframe) ─────────────────────
  useEffect(() => {
    if (isEditor !== false || viewerType !== "zoom") return;

    let rafId1, rafId2;
    const elem = wrapperRef.current;
    if (!elem) return;

    const win = elem.ownerDocument?.defaultView || window;
    rafId1 = win.requestAnimationFrame(() => {
      rafId2 = win.requestAnimationFrame(() => {
        const el = wrapperRef.current;
        if (el && el.parentElement) {
          zoomInt(zoom, el, (pan) => {
            panZoomRef.current = pan;
          });
        }
      });
    });

    return () => {
      cancelAnimationFrame(rafId1);
      cancelAnimationFrame(rafId2);
      if (panZoomRef.current) {
        try {
          if (panZoomRef.current.parent) {
            panZoomRef.current.parent.removeEventListener(
              "wheel",
              panZoomRef.current.onWheel,
            );
            panZoomRef.current.parent.removeEventListener("keydown", panZoomRef.current.onKey);
          }
          panZoomRef.current.destroy();
        } catch (e) {
          /* destroy may fail if already gone */
        }
        panZoomRef.current = null;
        if (wrapperRef.current) {
          wrapperRef.current.style.transform = "";
          wrapperRef.current.style.transformOrigin = "";
          wrapperRef.current.style.cursor = "";
          wrapperRef.current.style.transition = "";
        }
      }
    };
  }, [
    isEditor,
    viewerType,
    disablePan,
    disableZoom,
    disableXAxis,
    disableYAxis,
    startScale,
    step,
    panOnlyWhenZoomed,
    contain,
  ]);

  // ── 3. Editor: wheel zoom listener ───────────────────────────────────────
  useEffect(() => {
    if (isEditor !== true || viewerType !== "zoom") return;
    const outer = outerRef.current;
    if (!outer) return;

    const handleWheel = (e) => {
      if (disableZoom) return;
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      // The same step as Panzoom takes on the page.
      const scale = scaleRef.current * Math.exp((dir * (step || 0.3) * 2) / 3);
      scaleRef.current = Math.min(Math.max(scale, 0.125), 12);
      applyTransform();
    };

    outer.addEventListener("wheel", handleWheel, { passive: false });
    return () => outer.removeEventListener("wheel", handleWheel);
  }, [isEditor, viewerType, disableZoom, step, contain]);

  // ── 4. Reset when startScale, Contain or Disable Zoom changes ───────────
  useEffect(() => {
    if (isEditor !== true) return;
    scaleRef.current = startScale || 1;
    posRef.current = { x: 0, y: 0 };
    applyTransform();
  }, [isEditor, startScale, contain, disableZoom]);

  // ── 5. Editor: Global drag listeners on ownerDocument ────────────────────
  // The listeners are on the document, not the element, so a drag goes on
  // when the cursor leaves the image.
  useEffect(() => {
    if (isEditor !== true || viewerType !== "zoom") return;
    const outer = outerRef.current;
    if (!outer) return;

    // ownerDocument is right for both the iframe (apiVersion 3) and the admin page (apiVersion 2).
    const doc = outer.ownerDocument || document;

    const handleMouseMove = (e) => {
      if (!dragging.current || disablePan) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      dragStart.current = { x: e.clientX, y: e.clientY };
      if (!disableXAxis) posRef.current.x += dx;
      if (!disableYAxis) posRef.current.y += dy;
      applyTransform();
    };

    const handleMouseUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      applyTransform();
    };

    doc.addEventListener("mousemove", handleMouseMove);
    doc.addEventListener("mouseup", handleMouseUp);

    return () => {
      doc.removeEventListener("mousemove", handleMouseMove);
      doc.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isEditor, viewerType, disablePan, disableXAxis, disableYAxis, contain]);

  // Contain works as on the page: Out Side keeps the box covered, In Side keeps the image inside.
  const containView = () => {
    const outer = outerRef.current;
    if (!outer || !["inside", "outside"].includes(contain)) return;
    const sc = "outside" === contain ? Math.max(scaleRef.current, 1) : Math.min(scaleRef.current, 1);
    const maxX = (Math.abs(sc - 1) * outer.clientWidth) / 2;
    const maxY = (Math.abs(sc - 1) * outer.clientHeight) / 2;
    const { x, y } = posRef.current;
    scaleRef.current = sc;
    posRef.current = { x: Math.min(Math.max(x, -maxX), maxX), y: Math.min(Math.max(y, -maxY), maxY) };
  };

  // Applies CSS transform directly to DOM (no React re-render needed)
  const applyTransform = () => {
    const elem = wrapperRef.current;
    if (!elem) return;
    containView();
    const { x, y } = posRef.current;
    const sc = scaleRef.current;
    elem.style.transform = `scale(${sc}) translate(${x / sc}px, ${y / sc}px)`;
    elem.style.transformOrigin = "50% 50%";
    if (!disableZoom || !disablePan) {
      elem.style.cursor = dragging.current
        ? "grabbing"
        : sc > 1 && !disablePan
        ? "grab"
        : !disableZoom
        ? "zoom-in"
        : "default";
    }
  };

  // ── 6. mousedown: only starts a drag ──────────────────────────────────────
  const handleMouseDown = (e) => {
    if (!isEditor || disablePan) return;
    dragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };

  return (
    <div
      className="bpivb-zoom-wapper"
      ref={outerRef}
      style={{
        overflow: "hidden",
        width: "100%",
        position: "relative",
      }}
      onMouseDown={isEditor ? handleMouseDown : undefined}
    >
      <div
        ref={wrapperRef}
        style={
          isEditor
            ? { userSelect: "none", width: "100%", height: "100%" }
            : { width: "100%", height: "100%" }
        }
      >
        <img src={img?.url} alt={img?.alt || img?.title || __("Zoomable image", "image-viewer")} />
      </div>
    </div>
  );
};

export default ZoomImage;
