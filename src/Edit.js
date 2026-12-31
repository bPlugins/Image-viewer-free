import { useBlockProps } from "@wordpress/block-editor";
import { useState, useEffect, useRef } from "react";
import { produce } from "immer";
import { dispatch, select, withSelect } from '@wordpress/data';
import { tabController } from "./utils/tabController";
import Style from "./Style";
import Viewer from "./Viewer";
import ClipBoard from "./admin/ClipBoard/shortCodeUI/ShortcodeCopy";
import { isPixelMaps } from "./utils/mapUnit";
import Settings from "./Components/Settings/Settings";

const Edit = (props) => {
  const {  attributes, setAttributes, clientId, isSelected, bpivbType, currentPostId,device } = props;

  const { maps} = attributes;

  // Saved only when missing or shared with a copy of this block, so opening a post does not change it.
  useEffect(() => {
    const { getClientIdsWithDescendants, getBlockAttributes } = select('core/block-editor');
    const shared = getClientIdsWithDescendants().some(
      (other) => other !== clientId && getBlockAttributes(other)?.cId === getBlockAttributes(clientId)?.cId
    );
    // Saved together with the insertion of the block, so Undo and Redo do not stop at it.
    const markNotPersistent = dispatch('core/block-editor').__unstableMarkNextChangeAsNotPersistent;
    if (!attributes.cId) {
      // A new block starts with no zoom border, so the control shows it as empty and
      // picking a colour draws one. Blocks saved before keep their border, and so does
      // content without a cId (patterns, imports) that brings its own.
      const color = attributes.zoom?.border?.color;
      markNotPersistent?.();
      setAttributes({
        cId: clientId.substring(0, 10),
        ...((!color || "#11d67400" === color) && {
          zoom: { ...attributes.zoom, border: { color: "", width: "", style: "solid" } },
        }),
      });
    } else if (shared) {
      markNotPersistent?.();
      setAttributes({ cId: clientId.substring(0, 10) });
    }
  }, [clientId]);

  useEffect(() => tabController(), [isSelected]);

  const [selectedIndex, setActiveIndex] = useState(0);
  // Undo can take the selected area away.
  const activeIndex = Math.max(0, Math.min(selectedIndex, maps.length - 1));

  const [overly, setOverly] = useState(false);
  const mainArea = useRef();

  const setMaps = (next) =>
    setAttributes({
      maps: isPixelMaps(maps) ? next.map((map) => ({ ...map, unit: "px" })) : next,
    });

  const addPosition = () => {
    // Each new area starts a little further in, so it does not hide the one before.
    let start = 0;
    while (start < 70 && maps.some(({ top, left }) => start === top && start === left)) start += 5;

    setMaps([
        ...maps,
        {
          mapColor: "#ddd6",
          mapBorder: {
            color: "#080714e0",
            width: "0px",
            style: "solid",
          },
          // Percent areas start small near the corner, so they sit on the image and leave
          // the others clickable. Pixel blocks keep their old size.
          ...(isPixelMaps(maps)
            ? { top: 100, left: 100, width: 100, height: 100 }
            : { top: start, left: start, width: 30, height: 30 }),
          shape: "rect",
          link: "",
          title: "",
          target: "_blank",
        },
    ]);
    setActiveIndex(maps.length);
  };

  const removePosition = (index) => {
    const remove = [...maps];
    remove.splice(index, 1);
    setMaps(remove);
    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };

  const updateItem = (index, val, type = "") => {
    const newItem = produce(maps, (draft) => {
      if (type) {
        draft[index][type] = val;
      } else {
        draft[index] = val;
      }
    });
    setMaps(newItem);
  };

useEffect(() => {
  const handler = (e) => {
    if (!mainArea.current?.contains(e.target)) {
      setOverly(false);
    }
  };

  // The document of the editor iframe.
  const doc = mainArea.current?.ownerDocument || document;
  doc.addEventListener("mousedown", handler);

  // Inside an iframe the outer window needs the listener too, for clicks outside.
  if (doc !== document) {
    document.addEventListener("mousedown", handler);
  }

  return () => {
    doc.removeEventListener("mousedown", handler);
    if (doc !== document) {
      document.removeEventListener("mousedown", handler);
    }
  };
}, []);


  //UTILS AER FUNCTION.JS AER MODDHE  ID TA JASCHE
  const id = `bpivbImageViewer-${clientId}`


  //shortCode
  const isBlockEditor = window?.wp?.blockEditor;


  //hotspot
  const isBackend = true;


  return (
    <div {...useBlockProps({ draggable: false })}>
      <Settings
        attributes={attributes}
        setAttributes={setAttributes}
        activeIndex={activeIndex}
        addPosition={addPosition}
        removePosition={removePosition}
        setActiveIndex={setActiveIndex}
        updateItem={updateItem}
        device={device}
      />

      <div id={id} data-bpivb-scope={clientId}>
        <Style attributes={attributes} scope={clientId} device={device} />

        {isBlockEditor && bpivbType === "bpivb" && (
          <ClipBoard shortCode={`[bpivb id=${currentPostId}]`} />
        )}

        <div
          ref={mainArea}
          className={`bpivbImageViewer ${overly ? "bpivb-overly" : ""}`}
          onClick={() => setOverly(true)}
        >
          <Viewer
            attributes={attributes}
            setActiveIndex={setActiveIndex}
            updateItem={updateItem}
            setAttributes={setAttributes}
            isBackend={isBackend}
            device={device}
          />
        </div>
      </div>
    </div>
  );
};
// export default Edit;
export default withSelect(select => {
  // apiVersion 3 compatible: core/edit-post → core/edit-site → core/editor fallback
  const editPost = select('core/edit-post');
  const editSite = select('core/edit-site');
  const editor   = select('core/editor');

  const getDeviceType =
    editPost?.getDeviceType ||
    editSite?.getDeviceType ||
    editor?.getDeviceType;

  const currentPostId = editor?.getCurrentPostId?.();
  const bpivbType     = editor?.getCurrentPostType?.();

  return {
    device: getDeviceType?.()?.toLowerCase() || 'desktop',
    currentPostId,
    bpivbType,
  };
})(Edit);
