import { HERO_STATS } from "../../data/topSections";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero__media" aria-hidden="true">
                <video className="hero__video" autoPlay muted loop playsInline preload="metadata">
                    <source src="./img/video.mp4" type="video/mp4" />
                </video>
                <div className="hero__overlay" />
            </div>

            <div className="container hero__inner">
                <div className="hero__content">
                    <h1 id="hero-title" className="hero__title">
                        Поддержка сайтов на Drupal
                    </h1>
                    <p className="hero__subtitle">
                        Сопровождение и поддержка сайтов на CMS Drupal любых версий и запущенности
                    </p>
                    <a href="#tariffs" className="btn btn--outline hero__cta">
                        ТАРИФЫ
                    </a>
                </div>

                <ul className="hero__stats" aria-label="Ключевые показатели компании">
                    {HERO_STATS.map((stat) => (
                        <li
                            key={stat.id}
                            className={`hero__stat${stat.featured ? " is-featured" : ""}`}
                        >
                            <div className="hero__stat-head">
                                <span className="hero__stat-val">{stat.value}</span>
                                {stat.icon && (
                                    <img
                                        src={stat.icon}
                                        alt={stat.iconAlt}
                                        className="hero__cup"
                                        width="59"
                                        height="58"
                                    />
                                )}
                            </div>
                            <p className="hero__stat-desc">{stat.desc}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
