// Sample photo: WordPress Photo Directory, CC0 (https://wordpress.org/photos/photo/5126afdd06/).
import defaultImage from "../assets/default-image.jpg";

// Older blocks saved a link to the earlier hosted sample photo.
const legacySample = "/2025/02/n-39.jpg";

// A new block shows the bundled sample photo until an image is picked.
export const withDefaultImage = (attributes) => {
  const { img = {} } = attributes;
  const isSample = img.isDefault || (img.url || "").endsWith(legacySample);
  return isSample ? { ...attributes, img: { ...img, url: defaultImage } } : attributes;
};
