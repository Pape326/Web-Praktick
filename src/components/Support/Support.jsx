import { SUPPORT_CARDS } from "../../data/topSections";
import "./Support.css";

export default function Support() {
    return (
        <section className="support" id="support" aria-labelledby="support-title">
            <div className="container">
                <h2 id="support-title" className="section-title support__title">
                    Поддержка
                    <br />
                    от Drupal-coder
                </h2>

                <ul className="support__grid">
                    {SUPPORT_CARDS.map((card) => (
                        <li key={card.id} className="support__card">
                            <span className="support__num">{card.num}</span>
                            <h3 className="support__card-title">{card.title}</h3>
                            <p className="support__card-text">{card.desc}</p>
                            <img
                                src={card.icon}
                                alt={card.iconAlt}
                                className="support__icon"
                                width="84"
                                height="84"
                                loading="lazy"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
