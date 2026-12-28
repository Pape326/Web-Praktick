import { useState } from 'react';
import './Faq.css';
import { faqItems } from '../../data/bottomSections';

export default function Faq() {
	// Первый вопрос открыт по умолчанию, как на макете
	const [openId, setOpenId] = useState(1);

	return (
		<section id="faq" className="section faq">
			<div className="container">
				<h2 className="section-title faq__title">FAQ</h2>

				<div className="faq__list">
					{faqItems.map((item) => {
						const isOpen = openId === item.id;
						const panelId = `faq-panel-${item.id}`;
						const triggerId = `faq-btn-${item.id}`;

						return (
							<article key={item.id} className={`faq__item${isOpen ? ' faq__item--open' : ''}`}>
								<h3 className="faq__heading">
									<button
										id={triggerId}
										type="button"
										className="faq__trigger"
										aria-expanded={isOpen}
										aria-controls={panelId}
										onClick={() => setOpenId(isOpen ? null : item.id)}
									>
										<span className="faq__num">{item.id}.</span>
										<span>{item.q}</span>
									</button>
								</h3>
								<div id={panelId} role="region" aria-labelledby={triggerId} className="faq__panel">
									<div className="faq__panel-inner">
										<p className="faq__answer">{item.a}</p>
									</div>
								</div>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
