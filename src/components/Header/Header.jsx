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
					className="header-logo"
				>
					<img
						src={logo}
						alt=""
					/>
				</a>

				<SiteNavigation className="header--navigation" />

				<SiteContacts className="header--contacts" />

				<button className="header-favorite">
					<img
						src={heart}
						alt="heart"
						className="header-favotite-svg header-svg"
					/>
					<span className="header-favorite-text header-text">Обране</span>
					<div className="header-favorite-count">
						<span className="header-favorite-count--text header-text">0</span>
					</div>
				</button>
			</div>
		</header>
	)
}

export default Header
