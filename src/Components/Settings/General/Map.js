import {
  PanelBody,
  SelectControl,
  TextControl,
  __experimentalNumberControl as NumberControl,
  Button,
  __experimentalBorderControl as BorderControl,
  __experimentalSpacer as Spacer,
  ToggleControl,
} from "@wordpress/components";
import { __, sprintf } from "@wordpress/i18n";
import { targetShape } from "../../../utils/options";
import { isPixelMaps } from "../../../utils/mapUnit";
import { safeStyle } from "../../../utils/safeStyle";
import { ColorControl } from "../../../../../bpl-tools/Components/ColorControl/ColorControl";

//device
const Map = ({
  updateItem,
  maps,
  activeIndex,
  removePosition,
  addPosition,
}) => {
  const {
    width: mapWidth,
    height: mapHeight,
    top,
    left,
    link,
    title,
    target,
    mapColor,
    shape,
    mapBorder,
    mapShow,
  } = maps[activeIndex] || {};
  const pixel = isPixelMaps(maps);
  const max = pixel ? undefined : 100;
  // Kept within the image, so a typed number never turns the block into a pixel one.
  // An emptied field keeps the last number.
  const updateSize = (val, key) => {
    const size = parseFloat(val);
    if (!Number.isNaN(size)) {
      updateItem(activeIndex, pixel ? size : Math.min(Math.max(size, 0), 100), key);
    }
  };

  return (
    <PanelBody
      className="bPlPanelBody"
      title={__("Maps Options", "image-viewer")}
      initialOpen={false}
    >
      <PanelBody
        className="bPlPanelBody"
        title={sprintf(/* translators: %d: number of the map area. */ __("Area-%d ", "image-viewer"), activeIndex + 1)}
        initialOpen={false}
      >
        <Spacer />
        <ToggleControl
          className="bPlMT20"
          label={__("Show Map Area On Frontend", "image-viewer")}
          checked={!!mapShow}
          __nextHasNoMarginBottom={true}
          onChange={(val) => {
            updateItem(activeIndex, val, "mapShow");
          }}
        />
        <Spacer />
        {mapShow && (
          <>
            <BorderControl
              label={
                <span className="bpivb-border-label">
                  {__("Border :", "image-viewer")}
                </span>
              }
              value={{ ...mapBorder, color: safeStyle(mapBorder?.color) }}
              onChange={(val) => {
                updateItem(activeIndex, val, "mapBorder");
              }}
            />
            <div style={{ marginTop: "20px" }}>
              <ColorControl
                style={{ marginTop: "20px" }}
                label={__("Map Color :", "image-viewer")}
                value={mapColor}
                onChange={(val) => {
                  updateItem(activeIndex, val, "mapColor");
                }}
                __next40pxDefaultSize={true}
              />
            </div>
          </>
        )}
        <Spacer />
        <SelectControl
          label={__("Shape Type", "image-viewer")}
          className="bPlMT10"
          value={shape}
          onChange={(val) => updateItem(activeIndex, val, "shape")}
          options={targetShape}
          __next40pxDefaultSize={true}
          help={__(
            "Changing the shape or type may need the Width/Height below adjusted to display correctly.",
            "image-viewer",
          )}
        />

        <TextControl
          __nextHasNoMarginBottom={true}
          label={__("Link", "image-viewer")}
          className="bPlMT10"
          value={link || ""}
          onChange={(val) => {
            updateItem(activeIndex, val, "link");
          }}
          __next40pxDefaultSize={true}
        />

        <ToggleControl
          className="bPlMT10"
          label={__("Open link in new tab", "image-viewer")}
          checked={target === "_blank"}
          onChange={(val) =>
            updateItem(activeIndex, val ? "_blank" : "_self", "target")
          }
        />

        <TextControl
          __nextHasNoMarginBottom={true}
          label={__("Title", "image-viewer")}
          className="bPlMT10"
          value={title || ""}
          onChange={(val) => {
            updateItem(activeIndex, val, "title");
          }}
          __next40pxDefaultSize={true}
        />

        <NumberControl
          label={pixel ? __("Width (px)", "image-viewer") : __("Width (%)", "image-viewer")}
          labelPosition="side"
          className="bPlMT10"
          min={0}
          max={max}
          value={mapWidth}
          onChange={(val) => updateSize(val, "width")}
          help={
            pixel
              ? __("This block was made with an older version, so its areas are in pixels.", "image-viewer")
              : __(
                  "Percent of the image's own width/height — not pixels — so the hotspot stays aligned with the image at any screen size.",
                  "image-viewer",
                )
          }
        />

        <NumberControl
          label={pixel ? __("Height (px)", "image-viewer") : __("Height (%)", "image-viewer")}
          labelPosition="side"
          className="bPlMT10"
          min={0}
          max={max}
          value={mapHeight}
          onChange={(val) => updateSize(val, "height")}
        />

        <NumberControl
          label={pixel ? __("Top (px)", "image-viewer") : __("Top (%)", "image-viewer")}
          labelPosition="side"
          className="bPlMT10"
          min={0}
          max={max}
          value={top}
          onChange={(val) => updateSize(val, "top")}
        />

        <NumberControl
          label={pixel ? __("Left (px)", "image-viewer") : __("Left (%)", "image-viewer")}
          labelPosition="side"
          className="bPlMT10"
          min={0}
          max={max}
          value={left}
          onChange={(val) => updateSize(val, "left")}
        />

        <div className="bpivb-item-action bPlMT20">
          {1 < maps.length && (
            <Button
              className="bpivb-remove-item"
              onClick={() => removePosition(activeIndex)}
            >
              {__("Remove", "image-viewer")}
            </Button>
          )}
        </div>
      </PanelBody>

      {/* Slide Add Button  */}
      <div className="bpivb-add-item">
        <Button onClick={addPosition}>
          {__("Add New Map", "image-viewer")}
        </Button>
      </div>
    </PanelBody>
  );
};
export default Map;
