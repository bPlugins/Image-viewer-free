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

const Viewer = ({ attributes: saved, clientId }) => {
  const attributes = withDefaultImage(saved);
  const { viewerType, img } = attributes;
  if (!img.url) return null;

  const SelectedComponent = themeMap[viewerType];

  if (SelectedComponent) {
    return <SelectedComponent attributes={attributes} clientId={clientId} />;
  }
  // A viewer made with the Pro version, now shown without it.
  return saved.img?.isDefault ? null : <img src={img.url} alt={img.alt || img.title || ""} />;
};

export default Viewer;
