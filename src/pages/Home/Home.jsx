import Advantages from '@/components/Advantages/Advantages'
import Consultation from '@/components/Consultation/Consultation'
import Feedback from '@/components/Feedback/Feedback'
import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import PopularProperties from '@/components/PopularProperties/PopularProperties'
import Footer from '@/components/Footer/Footer'

function Home() {
	return (
		<>
			<Header />
			<main>
				<Hero />
				<Advantages />
				<PopularProperties />
				<Feedback />
				<Consultation />
			</main>
			<Footer />
		</>
	)
}

export default Home
