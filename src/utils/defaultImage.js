// Sample photo: WordPress Photo Directory, CC0 (https://wordpress.org/photos/photo/5126afdd06/).
import defaultImage from "../assets/default-image.jpg";

// Older blocks saved a link to the earlier hosted sample photo.
const legacySample = "/2025/02/n-39.jpg";

// A new block shows the bundled sample photo until an image is picked. Values of
// the wrong type, only possible by editing the block by hand, are left out.
export const withDefaultImage = (attributes) => {
  const saved = attributes.img || {};
  const img = { ...saved, url: "string" === typeof saved.url ? saved.url : "" };
  if (img.isDefault || img.url.endsWith(legacySample)) {
    img.url = defaultImage;
  }
  const maps = Array.isArray(attributes.maps) ? attributes.maps.filter((map) => map && "object" === typeof map) : [];
  return { ...attributes, img, maps };
};
