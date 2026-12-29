import { PanelBody, SelectControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { viewerTypeOpt } from '../../../utils/options';
import { InlineDetailMediaUpload } from '../../../../../bpl-tools/Components/MediaControl/MediaControl';
import Label from '../../../../../bpl-tools/Components/Label/Label';
import { perUnit, pxUnit, vhUnit } from '../../../../../bpl-tools/utils/options';
import { panoHeight } from '../../../utils/panoHeight';

const Type = ({ attributes, setAttributes }) => {
  const { img, viewerType, width, height } = attributes;

  return (
    <>
      {/* Theme Style Control */}
      <PanelBody className="bPlPanelBody" title={__('Style Type ', 'image-viewer')} initialOpen={true}>
        <SelectControl label={__('Type :', 'image-viewer')} value={viewerType} __next40pxDefaultSize={true} labelPosition="side" options={viewerTypeOpt} onChange={val => setAttributes({ viewerType: val })} />
      </PanelBody>
      <PanelBody className="bPlPanelBody" title={__('Image Source & Type', 'image-viewer')} initialOpen={true}>
        <Label className="bPlMB5">{__('Image:', 'image-viewer')}</Label>
        <InlineDetailMediaUpload value={img} types={['image']} onChange={val => setAttributes({ img: val })} placeholder={__('Enter Image URL', 'image-viewer')} />
        {viewerType === 'pano' && (
          <>
            <UnitControl className="bPlMT20" label={__('Width:', 'image-viewer')} labelPosition="left" value={width} onChange={val => setAttributes({ width: val })} units={[pxUnit(), perUnit()]} />
            <UnitControl className="bPlMT10" label={__('Height:', 'image-viewer')} labelPosition="left" value={/%$/.test(height) ? panoHeight(height) : height} placeholder="320" onChange={val => setAttributes({ height: val })} units={[pxUnit(), vhUnit()]} />
          </>
        )}
      </PanelBody>
    </>
  );
};
export default Type;
