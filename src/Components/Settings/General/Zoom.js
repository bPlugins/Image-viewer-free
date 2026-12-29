import { PanelBody, RangeControl, SelectControl, ToggleControl, __experimentalBorderControl as BorderControl, __experimentalSpacer as Spacer } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { zoomContainOpt } from '../../../utils/options';
import { safeStyle } from '../../../utils/safeStyle';

const Zoom = ({ updateObject, zoom }) => {
  //zoom
  const { disablePan, disableZoom, disableXAxis, disableYAxis, startScale, step, contain, border } = zoom;
  return (
    <PanelBody className="bPlPanelBody" title={__('Zoom Options', 'image-viewer')} initialOpen={true}>
      <ToggleControl label={__('Disable Pan', 'image-viewer')} className="bPlMT10" checked={disablePan} onChange={val => updateObject('zoom', 'disablePan', val)} __nextHasNoMarginBottom={true} />

      <ToggleControl label={__('Disable Zoom', 'image-viewer')} className="bPlMT10" checked={disableZoom} onChange={val => updateObject('zoom', 'disableZoom', val)} __nextHasNoMarginBottom={true} />

      <ToggleControl label={__('Disable X Axis', 'image-viewer')} className="bPlMT10" checked={disableXAxis} onChange={val => updateObject('zoom', 'disableXAxis', val)} __nextHasNoMarginBottom={true} />

      <ToggleControl label={__('Disable Y Axis', 'image-viewer')} className="bPlMT10" checked={disableYAxis} onChange={val => updateObject('zoom', 'disableYAxis', val)} __nextHasNoMarginBottom={true} />

      <Spacer />
      <BorderControl label={<span className="bpivb-border-label">{__('Border :', 'image-viewer')}</span>} value={{ ...border, color: safeStyle(border?.color) }} onChange={val => updateObject('zoom', 'border', val)} />
      <Spacer />
      <RangeControl label={__('Start Scale', 'image-viewer')} className="bPlMT10" value={startScale} min={0.5} max={12} step={0.1} onChange={val => updateObject('zoom', 'startScale', val)} />

      <RangeControl label={__('Step', 'image-viewer')} className="bPlMT10" value={step} min={0.1} max={Math.max(3, step || 0)} step={0.1} onChange={val => updateObject('zoom', 'step', val)} />

      <SelectControl
        label={__('Contain', 'image-viewer')}
        className="bPlMT10"
        value={contain}
        options={zoomContainOpt}
        onChange={val => updateObject('zoom', 'contain', val)}
        __next40pxDefaultSize={true}
        help={__('Null: no panning limit. In Side: keeps the image fully inside the viewer, so it cannot be zoomed in. Out Side: keeps the viewer fully covered by the image (no empty space at the edges when zoomed).', 'image-viewer')}
      />
    </PanelBody>
  );
};
export default Zoom;
