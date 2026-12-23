// The shared Welcome page for a free plugin, with the Pro card kept. It is put
// together here so the bundle holds no Pro plan code.
import Overview from '../../../../bpl-tools/Admin/Welcome/Overview/Free';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import ProAds from '../../../../bpl-tools/Admin/Welcome/ProAds';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import '../../../../bpl-tools/Admin/Welcome/style.scss';

const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<Overview {...props} />

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<ProAds {...props} />
		</div>

		<Info {...props} />
	</div>;
};
export default Welcome;
