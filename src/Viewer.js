import { __ } from "@wordpress/i18n";
import ZoomImage from './Components/Theme/ZoomImage';
import ImageMagnify from './Components/Theme/ImageMagnify';
import ImagePano from './Components/Theme/ImagePano';
import ImageMap from './Components/Theme/ImageMap';
import { withDefaultImage } from "./utils/defaultImage";

const Viewer = ({ attributes: saved, setAttributes, setActiveIndex, updateItem }) => {
    const attributes = withDefaultImage(saved);
    const { viewerType, img } = attributes;
    // WordPress stores & as &amp; in posts of people without unfiltered_html.
    if (img.url?.includes("&amp;")) attributes.img = { ...img, url: img.url.replaceAll("&amp;", "&") };
    if (!img.url) return <p>{__("Choose an image in the block settings.", "image-viewer")}</p>;
    return (
      <>
        {/* Render viewer based on viewerType */}
        {viewerType === "zoom" && <ZoomImage attributes={attributes} />}
        {viewerType === "magnify" && <ImageMagnify attributes={attributes} />}
        {viewerType === "map" && (
          // imageMapEle
          <ImageMap
            attributes={attributes}
            setAttributes={setAttributes}
            setActiveIndex={setActiveIndex}
            updateItem={updateItem}
          />
        )}

        {viewerType === "pano" && (
          <ImagePano attributes={attributes} />
        )}

        {/* A viewer made with the Pro version, shown as on the page. */}
        {!["zoom", "magnify", "map", "pano"].includes(viewerType) && <img src={attributes.img.url} alt={img.alt || img.title || ""} />}
      </>
    );
};

export default Viewer;
