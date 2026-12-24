// Данные для шапки, первого экрана и верхних секций страницы

export const NAV_ITEMS = [
    {
        href: "#support",
        id: "nav-support",
        isActive: true,
        label: "ПОДДЕРЖКА DRUPAL",
    },
    {
        href: "#competencies",
        id: "nav-admin",
        label: "АДМИНИСТРИРОВАНИЕ",
        submenuId: "mobile-submenu-admin",
        submenu: [
            {
                href: "#competencies",
                id: "sub-migration",
                label: "МИГРАЦИЯ",
            },
            {
                href: "#expertise",
                id: "sub-backups",
                label: "БЭКАПЫ",
            },
            {
                href: "#competencies",
                id: "sub-security",
                label: "АУДИТ БЕЗОПАСНОСТИ",
            },
            {
                href: "#cases",
                id: "sub-speed",
                label: "ОПТИМИЗАЦИЯ СКОРОСТИ",
            },
            {
                href: "#support",
                id: "sub-https",
                label: "ПЕРЕЕЗД НА HTTPS",
            },
        ],
    },
    {
        href: "#competencies",
        id: "nav-promo",
        label: "ПРОДВИЖЕНИЕ",
    },
    {
        href: "#competencies",
        id: "nav-ads",
        label: "РЕКЛАМА",
    },
    {
        href: "#team",
        id: "nav-about",
        label: "О НАС",
        submenuId: "mobile-submenu-about",
        submenu: [
            {
                href: "#team",
                id: "sub-team",
                label: "КОМАНДА",
            },
            {
                href: "#expertise",
                id: "sub-drupalgive",
                label: "DRUPALGIVE",
            },
            {
                href: "#cases",
                id: "sub-blog",
                label: "БЛОГ",
            },
            {
                href: "#expertise",
                id: "sub-courses",
                label: "КУРСЫ DRUPAL",
            },
        ],
    },
    {
        href: "#cases",
        id: "nav-projects",
        label: "ПРОЕКТЫ",
    },
    {
        href: "#contacts",
        id: "nav-contacts",
        label: "КОНТАКТЫ",
    },
];

// Карточки статистики на первом экране
export const HERO_STATS = [
    {
        id: "stat-rating",
        value: "#1",
        featured: true,
        icon: "./img/cup.png",
        iconAlt: "Кубок",
        desc: "Drupal-разработчик в России по версии Рейтинга Рунета",
    },
    {
        id: "stat-exp",
        value: "3+",
        desc: "средний опыт специалистов более 3 лет",
    },
    {
        id: "stat-years",
        value: "14",
        desc: "лет опыта в сфере Drupal",
    },
    {
        id: "stat-modules",
        value: "50+",
        desc: "модулей и тем в формате DrupalGive",
    },
    {
        id: "stat-hours",
        value: "90 000+",
        desc: "часов поддержки сайтов на Drupal",
    },
    {
        id: "stat-projects",
        value: "300+",
        desc: "Проектов на поддержке",
    },
];

// Секция компетенций (8 пунктов)
export const COMPETENCIES = [
    {
        id: "comp-1",
        icon: "./img/competency-1.svg",
        iconAlt: "Добавление информации на сайт",
        text: "Добавление информации на сайт, создание новых разделов",
    },
    {
        id: "comp-2",
        icon: "./img/competency-2.svg",
        iconAlt: "Разработка модулей сайта",
        text: "Разработка и оптимизация модулей сайта",
    },
    {
        id: "comp-3",
        icon: "./img/competency-3.svg",
        iconAlt: "Интеграция с CRM и 1C",
        text: "Интеграция с CRM, 1C, платежными системами, любыми веб-сервисами",
    },
    {
        id: "comp-4",
        icon: "./img/competency-4.svg",
        iconAlt: "Доработки функционала и дизайна",
        text: "Любые доработки функционала и дизайна",
    },
    {
        id: "comp-5",
        icon: "./img/competency-5.svg",
        iconAlt: "Аудит безопасности Drupal",
        text: "Аудит и мониторинг безопасности Drupal сайтов",
    },
    {
        id: "comp-6",
        icon: "./img/competency-6.svg",
        iconAlt: "Миграция и апгрейд Drupal",
        text: "Миграция, импорт контента и апгрейд Drupal",
    },
    {
        id: "comp-7",
        icon: "./img/competency-7.svg",
        iconAlt: "Оптимизация скорости Drupal",
        text: "Оптимизация и ускорение Drupal-сайтов",
    },
    {
        id: "comp-8",
        icon: "./img/competency-8.svg",
        iconAlt: "Веб-маркетинг и SEO",
        text: "Веб-маркетинг, консультации и работы по SEO",
    },
];

// Карточки поддержки от Drupal-coder (01–08)
export const SUPPORT_CARDS = [
    {
        id: "sup-1",
        num: "01.",
        title: "Постановка задачи по Email",
        desc: "Удобная и привычная модель постановки задач, при которой задачи фиксируются и никогда не теряются.",
        icon: "./img/support1.svg",
        iconAlt: "Постановка задачи по Email",
    },
    {
        id: "sup-2",
        num: "02.",
        title: "Система Helpdesk – отчетность, прозрачность",
        desc: "Возможность посмотреть все заявки в работе и отработанные часы в личном кабинете через браузер.",
        icon: "./img/support2.svg",
        iconAlt: "Система Helpdesk",
    },
    {
        id: "sup-3",
        num: "03.",
        title: "Расширенная техническая поддержка",
        desc: "Возможность организации расширенной техподдержки с 6:00 до 22:00 без выходных.",
        icon: "./img/support3.svg",
        iconAlt: "Расширенная техподдержка",
    },
    {
        id: "sup-4",
        num: "04.",
        title: "Персональный менеджер проекта",
        desc: "Ваш менеджер проекта всегда в курсе текущего состояния проекта и в любой момент готов ответить на любые вопросы.",
        icon: "./img/support4.svg",
        iconAlt: "Персональный менеджер",
    },
    {
        id: "sup-5",
        num: "05.",
        title: "Удобные способы оплаты",
        desc: "Безналичный расчет по договору или электронные деньги: WebMoney, Яндекс.Деньги, Paypal.",
        icon: "./img/support5.svg",
        iconAlt: "Удобные способы оплаты",
    },
    {
        id: "sup-6",
        num: "06.",
        title: "Работаем с SLA и NDA",
        desc: "Работа в рамках соглашений о конфиденциальности и об уровне качества работ.",
        icon: "./img/support6.svg",
        iconAlt: "SLA и NDA",
    },
    {
        id: "sup-7",
        num: "07.",
        title: "Штатные специалисты",
        desc: "Надежные штатные специалисты, никаких фрилансеров.",
        icon: "./img/support7.svg",
        iconAlt: "Штатные специалисты",
    },
    {
        id: "sup-8",
        num: "08.",
        title: "Удобные каналы связи",
        desc: "Консультации по телефону, скайпу, в месенджерах.",
        icon: "./img/support8.svg",
        iconAlt: "Удобные каналы связи",
    },
];

// Пункты блока экспертизы
export const EXPERTISE_ITEMS = [
    {
        id: "exp-1",
        text: "Только системный подход – контроль версий, резервирование и тестирование!",
    },
    {
        id: "exp-2",
        text: "Только Drupal сайты, не берем на поддержку сайты на других CMS!",
    },
    {
        id: "exp-3",
        text: "Участвуем в разработке ядра Drupal и модулей на Drupal.org, разрабатываем ",
        linkHref: "https://www.drupal.org/project/project_module",
        linkLabel: "свои модули Drupal",
        suffix: " в формате DrupalGive",
    },
    {
        id: "exp-4",
        text: "Поддерживаем сайты на Drupal 5, 6, 7 и 8",
    },
];
