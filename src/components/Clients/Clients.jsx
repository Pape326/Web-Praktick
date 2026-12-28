import './Clients.css';
import { clientLogos } from '../../data/bottomSections';

const rowOne = [...clientLogos, ...clientLogos];
const rowTwoBase = [...clientLogos.slice(4), ...clientLogos.slice(0, 4)];
const rowTwo = [...rowTwoBase, ...rowTwoBase];

export default function Clients() {
	return (
		<section id="clients" className="section clients">
			<div className="container">
				<h2 className="section-title clients__title">С нами работают</h2>
				<p className="clients__subtitle">
					Десятки компаний доверяют нам самое ценное, что у них есть в интернете — свои сайты.
				</p>
			</div>

			<div className="clients__marquee">
				<div className="clients__track clients__track--left">
					{rowOne.map((logo, i) => (
						<div key={`a-${logo.id}-${i}`} className="clients__tile" aria-hidden={i >= clientLogos.length}>
							<img src={logo.src} alt={i < clientLogos.length ? logo.alt : ''} className="clients__logo" loading="lazy" />
						</div>
					))}
				</div>

				<div className="clients__track clients__track--right">
					{rowTwo.map((logo, i) => (
						<div key={`b-${logo.id}-${i}`} className="clients__tile" aria-hidden={i >= rowTwoBase.length}>
							<img src={logo.src} alt={i < rowTwoBase.length ? logo.alt : ''} className="clients__logo" loading="lazy" />
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
