// Sample photo: WordPress Photo Directory, CC0 (https://wordpress.org/photos/photo/5126afdd06/).
import defaultImage from "../assets/default-image.jpg";
// Sample 360 photo: Poly Haven, Table Mountain 2, CC0 (https://polyhaven.com/a/table_mountain_2).
import defaultPanorama from "../assets/default-panorama.jpg";

// Older blocks saved a link to the earlier hosted sample photo.
const legacySample = "/2025/02/n-39.jpg";

// A new block shows the bundled sample photo until an image is picked. Values of
// the wrong type, only possible by editing the block by hand, are left out.
export const withDefaultImage = (attributes) => {
  const saved = attributes.img || {};
  const img = { ...saved, url: "string" === typeof saved.url ? saved.url : "" };
  if (img.isDefault || img.url.endsWith(legacySample)) {
    img.url = "pano" === attributes.viewerType ? defaultPanorama : defaultImage;
  }
  const maps = Array.isArray(attributes.maps) ? attributes.maps.filter((map) => map && "object" === typeof map) : [];
  return { ...attributes, img, maps };
};
