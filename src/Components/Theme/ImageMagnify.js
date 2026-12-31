import { useEffect, useRef } from 'react';
import $ from 'jquery';
import { magnifySizes } from '../../utils/magnifySize';

const ImageMagnify = ({ attributes }) => {
  const { magnify, cId, img } = attributes;
  const wrapper = useRef(null);

  const [finalWidth, finalHeight] = magnifySizes(magnify?.finalWidth, magnify?.finalHeight);
  const [magnifiedWidth, magnifiedHeight] = magnifySizes(magnify?.magnifieWidth, magnify?.magnifieHeight);
  const sizes = {
    'data-magnify-finalwidth': finalWidth,
    'data-magnify-finalheight': finalHeight,
    'data-magnify-magnifiedwidth': magnifiedWidth,
    'data-magnify-magnifiedheight': magnifiedHeight,
  };

  useEffect(() => {
    const imgEle = wrapper.current?.querySelector('img');
    if (!imgEle) return;

    const lens = $(imgEle).bpivbMagnify();
    return () => lens.destroy();
  }, [magnify, img?.url]);

  return (
    <div>
      <div className={`bpivb-magnify-${cId}`} ref={wrapper}>
        <img
          src={img?.url}
          alt={img?.alt || img?.title}
          data-magnify-src={img?.url}
          data-magnify-speed={magnify?.speed}
          data-magnify-timeout={magnify?.timeOut} // Touch devices only.
          // touchBottomOffset='0'
          {...Object.fromEntries(Object.entries(sizes).filter(([, size]) => size))}
          data-magnify-limitbounds={magnify?.limitBounds ? 'true' : 'false'}
          data-magnify-mobilecloseevent="touchstart"
        />
      </div>
    </div>
  );
};

export default ImageMagnify;
