import { __ } from '@wordpress/i18n';
import Button from '../../../../bpl-tools/Components/Button/Button';
import '../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

const ProCard = ({ planLink }) => <div className='bPlAdvertiseCard getPro'>
	<div className='badge'>{__('Recommended', 'image-viewer')}</div>

	<h4>{__('Go for Pro Plan', 'image-viewer')}</h4>
	<p>{__('See what the Pro version adds.', 'image-viewer')}</p>

	<Button variant='primary' href={planLink} target='_blank' rel='noopener noreferrer'>
		{__('Get Pro Access', 'image-viewer')}
	</Button>
</div>;
export default ProCard;
