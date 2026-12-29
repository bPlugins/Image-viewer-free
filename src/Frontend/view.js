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

    // Not the id: a page can show one viewer twice, and ids can be typed into a page.
    const scope = Math.random().toString(36).slice(2);
    directory.dataset.bpivbScope = scope;

    createRoot(directory).render(
      <>
        <Style attributes={attributes} scope={scope} />
        <div className="bpivbImageViewer">
          <Viewer attributes={attributes} clientId={scope} />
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
