import { useEffect, useRef } from 'react';
import $ from 'jquery';

const ImageMagnify = ({ attributes }) => {
  const { magnify, cId, img } = attributes;
  const wrapper = useRef(null);

  // 500 is only block.json's placeholder. Left out, the lens uses the size the image has on screen.
  const finalWidthIsDefault = !magnify?.finalWidth || magnify.finalWidth === 500;
  const finalHeightIsDefault = !magnify?.finalHeight || magnify.finalHeight === 500;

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
          data-magnify-timeout={magnify?.timeOut} //ata just  frontend aer tablete aer mobile kaj kore
          // touchBottomOffset='0'
          {...(!finalWidthIsDefault ? { 'data-magnify-finalwidth': magnify.finalWidth } : {})}
          {...(!finalHeightIsDefault ? { 'data-magnify-finalheight': magnify.finalHeight } : {})}
          {...(magnify?.magnifieWidth ? { 'data-magnify-magnifiedwidth': magnify.magnifieWidth } : {})}
          {...(magnify?.magnifieHeight ? { 'data-magnify-magnifiedheight': magnify.magnifieHeight } : {})}
          data-magnify-limitbounds={magnify?.limitBounds ? 'true' : 'false'}
          data-magnify-mobilecloseevent="touchstart"
        />
      </div>
    </div>
  );
};

export default ImageMagnify;
