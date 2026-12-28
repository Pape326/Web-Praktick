import { useEffect, useRef } from "react";
import { useRafModal } from "../../hooks/useRafModal";
import ContactForm from "../ContactForm/ContactForm";
import "./ContactModal.css";

export default function ContactModal({ onClose }) {
    const { shouldRender, phase, dialogStyle, backdropStyle } = useRafModal();
    const closeRef = useRef(null);

    // Закрытие по клавише Escape и блокировка прокрутки фона
    useEffect(() => {
        if (!shouldRender) return undefined;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e) => {
            if (e.key === "Escape" && onClose) onClose();
        };
        window.addEventListener("keydown", onKey);
        if (closeRef.current && phase === "open") closeRef.current.focus();
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose, phase, shouldRender]);

    if (!shouldRender) return null;

    return (
        <div
            className="cmodal"
            style={backdropStyle}
            role="presentation"
            onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}
        >
            <div
                className="cmodal__dialog"
                style={dialogStyle}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-contact-title"
            >
                <button
                    ref={closeRef}
                    type="button"
                    className="cmodal__close"
                    aria-label="Закрыть окно заявки"
                    onClick={onClose}
                >
                    ×
                </button>
                <h2 id="modal-contact-title" className="cmodal__title">Оставить заявку на поддержку сайта</h2>
                <p className="cmodal__sub">Оставьте контакты, и мы подберём оптимальный тариф.</p>
                <ContactForm mode="modal" />
            </div>
        </div>
    );
}
