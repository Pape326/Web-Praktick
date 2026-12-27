import './Footer.css';

const socials = [
  { label: 'ВКонтакте', path: 'M12.79 17.5c-5.47 0-8.6-3.75-8.73-10h2.75c.09 4.58 2.11 6.52 3.71 6.92V7.5h2.59v3.95c1.58-.17 3.24-1.97 3.8-3.95h2.59c-.43 2.44-2.23 4.24-3.51 4.98 1.28.6 3.33 2.17 4.11 5.02h-2.85c-.61-1.9-2.13-3.37-4.14-3.57v3.57h-.32z' },
  { label: 'Telegram', path: 'M21.43 4.22L2.94 11.35c-1.26.5-1.25 1.21-.23 1.52l4.74 1.48 10.97-6.92c.52-.32 1-.15.61.2L10.14 15.65l-.33 4.93c.48 0 .7-.22.97-.48l2.33-2.26 4.84 3.57c.89.49 1.53.24 1.75-.82l3.17-14.94c.32-1.3-.5-1.89-1.44-1.43z' },
  { label: 'YouTube', path: 'M21.58 7.19a2.5 2.5 0 00-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 002.42 7.19C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 001.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 001.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81zM10 15.25V8.75L15.6 12 10 15.25z' },
];

export default function Footer({ formSlot }) {
  return (
    <footer id="contacts" className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__info">
            <h2 className="footer__title">Оставить заявку на поддержку сайта</h2>
            <p className="footer__desc">
              Срочно нужна поддержка сайта? Ваша команда не успевает справиться или предыдущий
              подрядчик не справился с работой? Оставьте заявку, и наш менеджер с вами свяжется!
            </p>
            <div className="footer__contacts">
              <a href="tel:88002222673" className="footer__link footer__link--phone">8 800 222-26-73</a>
              <a href="mailto:info@drupal-coder.ru" className="footer__link footer__link--email">info@drupal-coder.ru</a>
            </div>
          </div>

          <div className="footer__form">{formSlot}</div>
        </div>

        <div className="footer__bottom">
          <ul className="footer__socials" aria-label="Социальные сети">
            {socials.map((s) => (
              <li key={s.label}>
                <a href="#contacts" className="footer__social" aria-label={s.label}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <p className="footer__copy">
            Проект ООО «Инитлаб», Краснодар, Россия. Drupal является зарегистрированной торговой маркой Dries Buytaert.
          </p>
        </div>
      </div>
    </footer>
  );
}
