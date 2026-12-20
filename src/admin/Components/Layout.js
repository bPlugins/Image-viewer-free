import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';
import Header from './Header';

const navigation = [
	{ name: __('Welcome', 'image-viewer'), href: '/welcome' },
	{ name: __('Demos', 'image-viewer'), href: '/demos' },
	{ name: __('Pricing', 'image-viewer'), href: '/pricing' },
	{ name: __('Feature Comparison', 'image-viewer'), href: '/feature-comparison' },
	{ name: __('Settings', 'image-viewer'), href: '/settings' }
];

const Layout = (props) => {
	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation
					?.map((item, index) => <Link
						key={index}
						to={item.href}
						className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
					>
						{item.name}
					</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;
