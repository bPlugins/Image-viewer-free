import ResizableDraggable from "./ResizableDragable";
import { isPixelMaps } from "../../utils/mapUnit";

const ImageMap = ({attributes,setActiveIndex,updateItem}) => {
  const { maps, img } = attributes;
  const pixel = isPixelMaps(maps);
  return (
  <div className="bpivbImageMap">
      <img src={img?.url} alt={img?.alt || img?.title} />
      {maps?.map((image, index) => {
        return (
          <ResizableDraggable
            key={index}
            pixel={pixel}
            bgColor={image?.mapColor}
            shape={image?.shape}
            mapBorder={image?.mapBorder}
            onClick={() => setActiveIndex(index)}
            value={image}
            onChange={(info) => updateItem(index, { ...image, ...info })}
          />
        );
      })}
    </div>
  )
}

export default ImageMap;
