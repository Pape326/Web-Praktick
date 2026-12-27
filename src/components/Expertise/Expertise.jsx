import { EXPERTISE_ITEMS } from "../../data/topSections";
import "./Expertise.css";

export default function Expertise() {
    return (
        <section className="expertise" id="expertise" aria-labelledby="expertise-title">
            <div className="container">
                <div className="expertise__content">
                    <h2 id="expertise-title" className="section-title expertise__title">
                        Экспертиза в Drupal,
                        <br />
                        опыт 14 лет!
                    </h2>

                    <ul className="expertise__list">
                        {EXPERTISE_ITEMS.map((item) => (
                            <li key={item.id} className="expertise__item">
                                <p className="expertise__text">
                                    {item.text}
                                    {item.linkHref && (
                                        <a
                                            href={item.linkHref}
                                            className="expertise__link"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item.linkLabel}
                                        </a>
                                    )}
                                    {item.suffix || null}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="expertise__laptop-wrap">
                <img
                    src="./img/laptop.png"
                    alt="Интерфейс панели управления задачами Drupal-coder на ноутбуке"
                    width="1134"
                    height="1094"
                    loading="lazy"
                />
            </div>
        </section>
    );
}
