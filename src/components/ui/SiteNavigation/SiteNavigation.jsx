import './SiteNavigation.scss'

function SiteNavigation({ className = '' }) {
	return (
		<nav className={`navigation ${className}`}>
			<ul className="navigation-list">
				<li className="navigation-item">
					<button className="navigation-button">Головна</button>
				</li>
				<li className="navigation-item">
					<button className="navigation-button">Про нас</button>
				</li>
				<li className="navigation-item">
					<button className="navigation-button">Об'єкти</button>
				</li>
				<li className="navigation-item">
					<button className="navigation-button">Відгуки</button>
				</li>
				<li className="navigation-item">
					<button className="navigation-button">Контакти</button>
				</li>
			</ul>
		</nav>
	)
}

export default SiteNavigation
