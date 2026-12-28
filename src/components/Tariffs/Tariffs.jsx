import './Tariffs.css';
import { tariffs } from '../../data/bottomSections';

export default function Tariffs({ onOpenModal }) {
	// Передаём координаты нажатой кнопки для анимации попапа (rAF)
	const handleOpen = (e) => {
		e.preventDefault();
		onOpenModal?.(e.currentTarget.getBoundingClientRect());
	};

	return (
		<section id="tariffs" className="section tariffs">
			<div className="container tariffs__inner">
				<h2 className="section-title tariffs__title">Тарифы</h2>

				<div className="tariffs__grid">
					{tariffs.map((plan) => (
						<article key={plan.id} className={`tariff-card${plan.featured ? ' tariff-card--featured' : ''}`}>
							<div className="tariff-card__head">
								<h3 className="tariff-card__name">{plan.name}</h3>
								<p className="tariff-card__price">{plan.price}</p>
							</div>

							<ul className="tariff-card__list">
								{plan.features.map((feat, i) => (
									<li key={i} className="tariff-card__item">{feat}</li>
								))}
							</ul>

							<button
								type="button"
								className={`btn ${plan.featured ? 'btn--accent' : 'btn--outline'} tariff-card__btn`}
								onClick={handleOpen}
							>
								СВЯЖИТЕСЬ С НАМИ
							</button>
						</article>
					))}
				</div>

				<p className="tariffs__note">
					Вам не подходят наши тарифы? Оставьте заявку и мы предложим вам индивидуальные условия!
				</p>
				<a href="#contacts" className="tariffs__custom" onClick={handleOpen}>
					ПОЛУЧИТЬ ИНДИВИДУАЛЬНЫЙ ТАРИФ
				</a>
			</div>
		</section>
	);
}
