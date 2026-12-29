import "../utils/publicPath";
import { createRoot } from "react-dom/client";
import "@photo-sphere-viewer/core/index.css";
import "../style.scss";
import Style from "../Style";
import Viewer from "./Viewer";

const mountViewers = () => {
  document.querySelectorAll(".wp-block-bpivb-image-viewer-directory[data-attributes]").forEach((directory) => {
    let attributes;
    try {
      attributes = JSON.parse(directory.dataset.attributes);
    } catch (err) {
      return; // The other viewers on the page still load.
    }

    createRoot(directory).render(
      <>
        <Style attributes={attributes} id={directory.id} />
        <div className="bpivbImageViewer">
          <Viewer attributes={attributes} clientId={directory.id} />
        </div>
      </>,
    );

    directory.removeAttribute("data-attributes");
  });
};

// A delayed script can start after the page is ready, when the event has already gone by.
if ("loading" === document.readyState) {
  document.addEventListener("DOMContentLoaded", mountViewers);
} else {
  mountViewers();
}
