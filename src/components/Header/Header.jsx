import './Header.scss'

import heart from '@/assets/svg/common/heart.svg'
import logo from '@/assets/svg/common/logo.svg'
import SiteContacts from '@/components/ui/SiteContacts/SiteContacts'
import SiteNavigation from '@/components/ui/SiteNavigation/SiteNavigation'

function Header() {
	return (
		<header className="header">
			<div className="container header-container">
				<a
					href="/"
					className="rieltor-logo"
				>
					<img
						src={logo}
						alt=""
					/>
				</a>

				<SiteNavigation className="navigation--header" />

				<SiteContacts className="header--contacts" />

				<button className="selected">
					<img
						src={heart}
						alt="heart"
						className="selected-svg header-svg"
					/>
					<span className="selected-text header-text">Обране</span>
					<div className="selected-count">
						<span className="selected-count-text header-text">0</span>
					</div>
				</button>
			</div>
		</header>
	)
}

export default Header
