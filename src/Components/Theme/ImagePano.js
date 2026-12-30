import { useEffect, useRef, useState } from "react";
import { pano } from "../../utils/functions";

const ImagePano = ({ attributes }) => {
  const { img, autoRotate, rotateSpeed, hideControl, width, height, panoSig } = attributes;
  const container = useRef(null);
  // Waits until an address is typed, so half of one is not requested.
  const [url, setUrl] = useState(img?.url);

  useEffect(() => {
    const timer = setTimeout(() => setUrl(img?.url), 600);
    return () => clearTimeout(timer);
  }, [img?.url]);

  // pano() returns its own clean-up, so an older call can never leave a second panorama behind.
  useEffect(
    () => pano(container.current, url, autoRotate, rotateSpeed, hideControl, panoSig),
    [url, autoRotate, rotateSpeed, hideControl, width, height, panoSig],
  );

  const alt = img?.alt || img?.title;
  // An "img" hides what is inside it from screen readers, so with buttons it is a group.
  const label = alt ? { role: hideControl ? "img" : "group", "aria-label": alt } : {};

  return <div className="bpivbPanorama" ref={container} {...label}></div>;
};

export default ImagePano;
