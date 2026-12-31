import { __ } from '@wordpress/i18n';
import Button from '../../../../bpl-tools/Components/Button/Button';
import '../../../../bpl-tools/Components/AdvertiseCard/style.scss';

const ProCard = ({ planLink }) => <div className='bpivbProCard'>
	<div className='bPlAdvertiseCard'>
		<div className='bPlAdvertiseCardBadge'>{__('Recommended', 'image-viewer')}</div>

		<h4>{__('Go for Pro Plan', 'image-viewer')}</h4>
		<p>{__('See what the Pro version adds.', 'image-viewer')}</p>

		<Button variant='primary' href={planLink} target='_blank' rel='noopener noreferrer'>
			{__('Get Pro Access', 'image-viewer')}
		</Button>
	</div>
</div>;
export default ProCard;
