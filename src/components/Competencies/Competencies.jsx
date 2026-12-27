import { COMPETENCIES } from "../../data/topSections";
import "./Competencies.css";

export default function Competencies() {
    return (
        <section className="section competencies" id="competencies" aria-labelledby="competencies-title">
            <div className="container">
                <div className="competencies__header">
                    <h2 id="competencies-title" className="section-title competencies__title">
                        13 лет совершенствуем компетенции в Друпал поддержке!
                    </h2>
                    <p className="competencies__subtitle">
                        Разрабатываем и оптимизируем модули, расширяем функциональность сайтов, обновляем дизайн
                    </p>
                </div>

                <ul className="competencies__grid">
                    {COMPETENCIES.map((item) => (
                        <li key={item.id} className="competencies__item">
                            <div className="competencies__icon-wrap">
                                <img src={item.icon} alt={item.iconAlt} width="81" height="81" loading="lazy" />
                            </div>
                            <p className="competencies__text">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
