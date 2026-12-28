import './Cases.css';
import { cases } from '../../data/bottomSections';

export default function Cases() {
	return (
		<section id="cases" className="section cases">
			<div className="container">
				<h2 className="section-title cases__title">Последние кейсы</h2>

				<div className="cases__grid">
					{cases.map((item) => (
						<article
							key={item.id}
							className={`case-card case-card--${item.variant} case-card--${item.span} case-card--art-${item.id}`}
						>
							<div className="case-card__media">
								{item.image && (
									<img src={item.image} alt={item.imageAlt} className="case-card__img" loading="lazy" />
								)}
								<span className="case-card__badge">{item.badge}</span>
							</div>

							<div className="case-card__body">
								<h3 className="case-card__title">{item.title}</h3>
								{item.date && <p className="case-card__date">{item.date}</p>}
								{item.desc && <p className="case-card__desc">{item.desc}</p>}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
