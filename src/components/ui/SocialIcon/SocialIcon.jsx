import './SocialIcon.scss'

function SocialIcon({ type, label, href, className = '' }) {
	return (
		<a
			href={href}
			className={`socials-link ${className}`}
			aria-label={label}
		>
			<span
				className={`socials-link-${type} socials-link-base-property`}
				aria-hidden="true"
			></span>
		</a>
	)
}

export default SocialIcon
