import heroRieltor from '@/assets/jpg/heroRieltor.png'
import human from '@/assets/svg/common/human.svg'
import calendar from '@/assets/svg/hero/calendar.svg'
import prize from '@/assets/svg/hero/prize.svg'
import GreenButton from '@/components/ui/GreenButton/GreenButton'
import './Hero.scss'

function Hero() {
	return (
		<section className="hero">
			<div className="container hero-container">
				<div className="info-block">
					<div className="info-block-text">
						<span className="info-block-suptitle">
							Нерухомість Полтавської області
						</span>
						<h1 className="info-block-title">
							Знайдіть свій ідеальний дім на <span>Полтавщині</span>
						</h1>
						<p className="info-block-subtitle">
							Квартири, будинки, котеджі, земельні ділянки та комерційна
							нерухомість — усе в одному місці
						</p>
					</div>
					<div className="info-block-buttons">
						<GreenButton>Відкрити каталог</GreenButton>
						<button className="sell-property-button">
							Продати нерухомість
						</button>
					</div>
					<div className="achivment-block">
						<ul className="achivment-list">
							<li className="achivment-list-item">
								<img
									src={human}
									alt="#"
								/>
								<span className="achivment-list-item-text">
									<span className="achivment-value">1000+</span>
									<span className="achivment-description">
										задоволених клієнтів
									</span>
								</span>
							</li>
							<li className="achivment-list-item">
								<img
									src={prize}
									alt="#"
								/>
								<span className="achivment-list-item-text">
									<span className="achivment-value">500+</span>
									<span className="achivment-description">успішних угод</span>
								</span>
							</li>
							<li className="achivment-list-item">
								<img
									src={calendar}
									alt="#"
								/>
								<span className="achivment-list-item-text">
									<span className="achivment-value">5 років</span>
									<span className="achivment-description">
										на ринку нерухомості
									</span>
								</span>
							</li>
						</ul>
					</div>
				</div>
				<div className="rieltor-block">
					<img
						src={heroRieltor}
						alt="#"
						className="rieltor-block-img"
					/>
					<div className="rieltor-block-insert">
						<div className="rieltor-block-insert-text">
							<div className="rieltor-title">
								<span className="rieltor-name">Юрій Бражненко</span>
								<span className="rieltor-subtitle">Рієлтор</span>
							</div>
							<span className="rieltor-block-subtitle">
								Допоможу знайти нерухомість, яка вам підходить.
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
