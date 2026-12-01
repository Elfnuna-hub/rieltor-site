import SocialIcon from '@/components/ui/SocialIcon/SocialIcon'

import './SiteContacts.scss'

function SiteContacts({ className = '' }) {
	return (
		<div className={`contacts ${className}`}>
			<div className="socials">
				<SocialIcon
					className='socials-link--header' 
					type="telegram"
					label="Написати в Телеграм"
					href='/'
				/>
				<SocialIcon
					className='socials-link--header' 
					type="viber"
					label="Написати в Вайбер"
					href='/'
				/>
				<SocialIcon
					className='socials-link--header' 
					type="tiktok"
					label="Написати в ТікТок"
					href='/'
				/>
			</div>

			<a
				href="/"
				className="phone-number"
			>
				<span
					className="phone-number-svg header-svg"
				/>
				<span className="phone-number-text header-text">
					+38 (050) 123 45 67
				</span>
			</a>
		</div>
	)
}

export default SiteContacts
