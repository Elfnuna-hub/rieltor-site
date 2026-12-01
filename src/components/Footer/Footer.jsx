import footerLogo from '@/assets/jpg/footer/footerLogo.png'
import SiteContacts from '@/components/ui/SiteContacts/SiteContacts'
import SiteNavigation from '@/components/ui/SiteNavigation/SiteNavigation'
import './Footer.scss'

function Footer() {
	return (
		<footer className="footer">
			<div className="footer-main">
				<div className="container footer-main-container">
					<img
						src={footerLogo}
						alt="logo"
						className="footer-logo"
					/>

					<div className="footer-main-navigation">
						<div className="footer--page-navigation">
							<h4>Навігація</h4>
							<SiteNavigation className="navigation" />
						</div>
						<div className="footer--real-estate">
							<h4>Об'єкти</h4>
							<ul className="real-estate-list">
								<li className="real-estate-item">
									<a
										href="/"
										className="real-estate-button"
									>
										Квартири
									</a>
								</li>
								<li className="real-estate-item">
									<a
										href="/"
										className="real-estate-button"
									>
										Будинки
									</a>
								</li>
								<li className="real-estate-item">
									<a
										href="/"
										className="real-estate-button"
									>
										Земельні ділянки
									</a>
								</li>
								<li className="real-estate-item">
									<a
										href="/"
										className="real-estate-button"
									>
										Комерційна нерухомість
									</a>
								</li>
								<li className="real-estate-item">
									<a
										href="/"
										className="real-estate-button"
									>
										Нові пропозиції
									</a>
								</li>
							</ul>
						</div>
					</div>
					<SiteContacts className="footer--contacts" />
				</div>
			</div>
			<div className="footer-bottom">
				<div className="container footer-bottom-container">
					<div className="footer-bottom-text">
						<span>© 2026 Рієлтор Миргород. Усі права захищені</span>
						<span>GitHub: elfnuna-hub</span>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
