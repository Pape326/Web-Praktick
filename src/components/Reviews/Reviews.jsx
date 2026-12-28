import { useState } from 'react';
import './Reviews.css';
import { reviews } from '../../data/bottomSections';

export default function Reviews() {
	const [index, setIndex] = useState(0);
	const total = reviews.length;
	const current = reviews[index];
	const pad = (n) => String(n).padStart(2, '0');

	// Зацикливаем переключение отзывов по кругу
	const prev = () => setIndex((i) => (i - 1 + total) % total);
	const next = () => setIndex((i) => (i + 1) % total);

	return (
		<section id="reviews" className="section reviews">
			<span className="reviews__quote" aria-hidden="true">«</span>

			<div className="container reviews__inner">
				<h2 className="section-title reviews__title">Отзывы</h2>

				<div className="reviews__stage">
					<div className="reviews__card">
						<div key={current.id} className="reviews__slide">
							<div className="reviews__logo-wrap">
								<img src={current.logo} alt={current.alt} className="reviews__logo" />
							</div>
							<blockquote className="reviews__text">{current.text}</blockquote>
							<p className="reviews__author">
								{current.author}{' '}
								<a href={current.site} target="_blank" rel="noopener noreferrer" className="reviews__link">
									{current.site}
								</a>
							</p>
						</div>

						<div className="reviews__controls">
							<button type="button" className="reviews__arrow" aria-label="Предыдущий отзыв" onClick={prev}>
								‹
							</button>
							<span className="reviews__counter" aria-live="polite">
								<strong>{pad(index + 1)}</strong> / {pad(total)}
							</span>
							<button type="button" className="reviews__arrow" aria-label="Следующий отзыв" onClick={next}>
								›
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
