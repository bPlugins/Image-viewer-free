import { sanitizeStyleTag } from './utils/sanitizeStyleTag';
import { cssSafeAttributes } from './utils/cssSafeAttributes';
import { safeBorder } from './utils/safeStyle';
import { panoHeight } from './utils/panoHeight';

const Style = ({ attributes: savedAttributes, scope }) => {
	const { width, height, magnify, zoom } = cssSafeAttributes(savedAttributes);

	// Set by our scripts, so markup typed into a page cannot share it. The :not() gives the
	// selector the weight of an id, which themes do not override by accident.
	const mainEl = `[data-bpivb-scope="${scope}"]:not(#_)`;
	const magnifyp = `${mainEl} .bpivb-magnify`;
	const magnifyLens = `${magnifyp} .bpivb-magnify-lens`;
	const bpivbImageViewer = `${mainEl} .bpivbImageViewer`;

	//magnify Function
	const shadows = Array.isArray(magnify?.shadow) ? magnify.shadow.filter(Boolean) : [];
	const boxShadowValue  = shadows.map((data) =>{
		const { hOffset = '0px', vOffset = '0px', blur = '0px', spreed = '7px', color = 'rgba(255, 255, 255, 0.85)', isInset = false } = data;
		let shadowStr = `${hOffset} ${vOffset} ${blur} ${spreed} ${color}`;
      if (isInset) {
          shadowStr += `, inset 0 0 40px 2px rgba(0,0,0,0.25)`;
      }
		return shadowStr;
	}).join(', ');


	//zoom Class
	const bpivbZoomWapper = `${bpivbImageViewer} .bpivb-zoom-wapper`;


	return <style dangerouslySetInnerHTML={{
		__html: sanitizeStyleTag(`
		${mainEl} {
			text-align:center;
		}
   ${bpivbZoomWapper}{
	    border: ${safeBorder(zoom?.border)};
	  }

		${mainEl} .bpivbPanorama{
			height:${panoHeight(height)};
			width:${width};
		}
		${magnifyLens}{
		   width: ${magnify?.height}px;
       height:${magnify?.height}px;
       box-shadow:${boxShadowValue};
		}
	`)}} />;
}
export default Style;
