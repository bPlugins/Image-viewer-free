import { __ } from "@wordpress/i18n";
import ZoomImage from "../Components/Theme/ZoomImage";
import ImageMagnify from "../Components/Theme/ImageMagnify";
import ImagePano from "../Components/Theme/ImagePano";
import ImageMapFront from "./ImageMapFront";
import { withDefaultImage } from "../utils/defaultImage";

const themeMap = {
  zoom: ZoomImage,
  magnify: ImageMagnify,
  pano: ImagePano,
  map: ImageMapFront,
};

const Viewer = ({ attributes: saved, clientId, imageMapEle }) => {
  const attributes = withDefaultImage(saved);
  const { viewerType } = attributes;

  const SelectedComponent = themeMap[viewerType];

  if (SelectedComponent) {
    return <SelectedComponent attributes={attributes} clientId={clientId} imageMapEle={imageMapEle} />;
  }
  return <p>{__("No viewer found for type:", "image-viewer")} {viewerType}</p>;
};

export default Viewer;
