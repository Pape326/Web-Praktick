import { useEffect, useRef } from "react";
import { NAV_ITEMS } from "../../data/topSections";
import { initMobileMenu } from "../../utils/mobileMenuJquery";
import "./Header.css";

export default function Header() {
    const headerRef = useRef(null);

    // Инициализируем jQuery-анимацию мобильного меню после монтирования
    useEffect(() => initMobileMenu(headerRef.current), []);

    return (
        <header className="site-header" id="top" ref={headerRef}>
            <div className="container site-header__desktop">
                <a className="site-header__logo" href="#top" aria-label="Drupal-coder — на главную">
                    <img src="./img/drupal-coder.svg" alt="Drupal-coder" width="168" height="26" />
                </a>

                <nav className="site-nav" aria-label="Основная навигация">
                    <ul className="site-nav__list">
                        {NAV_ITEMS.map((item) => (
                            <li
                                key={item.id}
                                className={`site-nav__item${item.submenu ? " has-dropdown" : ""}`}
                            >
                                <a
                                    href={item.href}
                                    className={`site-nav__link${item.isActive ? " is-active" : ""}`}
                                    aria-haspopup={item.submenu ? "true" : undefined}
                                >
                                    {item.label}
                                    {item.submenu && <span className="nav-caret" aria-hidden="true" />}
                                </a>
                                {item.submenu && (
                                    <ul className="site-nav__dropdown" aria-label={item.label}>
                                        {item.submenu.map((sub) => (
                                            <li key={sub.id}>
                                                <a href={sub.href} className="site-nav__dropdown-link">{sub.label}</a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="mobile-menu">
                <div id="mobile-nav-panel" className="mobile-nav" data-mobile-menu-panel>
                    <nav aria-label="Мобильная навигация">
                        <ul className="mobile-nav__list">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.id} className="mobile-nav__item">
                                    {item.submenu ? (
                                        <>
                                            <button
                                                type="button"
                                                className="mobile-nav__subtoggle"
                                                aria-expanded="false"
                                                aria-controls={item.submenuId}
                                            >
                                                {item.label}
                                                <span className="nav-caret" aria-hidden="true" />
                                            </button>
                                            <ul id={item.submenuId} className="mobile-nav__submenu">
                                                {item.submenu.map((sub) => (
                                                    <li key={sub.id}>
                                                        <a href={sub.href} className="mobile-nav__sublink">{sub.label}</a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    ) : (
                                        <a
                                            href={item.href}
                                            className={`mobile-nav__link${item.isActive ? " is-active" : ""}`}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="mobile-bar">
                    <a className="mobile-bar__logo" href="#top" aria-label="Drupal-coder — на главную">
                        <img src="./img/drupal-coder.svg" alt="Drupal-coder" width="140" height="22" />
                    </a>
                    <button
                        type="button"
                        className="mobile-bar__toggle"
                        data-mobile-menu-toggle
                        aria-expanded="false"
                        aria-controls="mobile-nav-panel"
                        aria-label="Открыть меню навигации"
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </div>
        </header>
    );
}
