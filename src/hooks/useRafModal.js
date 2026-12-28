import { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    closeModalComplete,
    openModalComplete,
    setModalProgress,
} from "../store/modalSlice";

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Покадровая анимация попапа через requestAnimationFrame от координат кнопки
export function useRafModal() {
    const dispatch = useDispatch();
    const { isOpen, phase, progress, originRect } = useSelector((s) => s.modal);
    const rafRef = useRef(null);
    const latestRef = useRef(progress);
    latestRef.current = progress;

    useEffect(() => {
        if (phase !== "opening" && phase !== "closing") return undefined;

        const opening = phase === "opening";
        const duration = opening ? 320 : 260;
        const from = latestRef.current;
        let start = null;

        const step = (ts) => {
            if (start === null) start = ts;

            const t = Math.min((ts - start) / duration, 1);
            const eased = easeOutCubic(t);
            const next = opening ? from + (1 - from) * eased : from * (1 - eased);

            dispatch(setModalProgress(next));

            if (t < 1) {
                rafRef.current = window.requestAnimationFrame(step);
            } else {
                rafRef.current = null;
                dispatch(opening ? openModalComplete() : closeModalComplete());
            }
        };

        rafRef.current = window.requestAnimationFrame(step);

        return () => {
            if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        };
    }, [dispatch, phase]);

    // Вычисляем смещение и масштаб от originRect нажатой кнопки к центру экрана
    const dialogStyle = useMemo(() => {
        const p = Math.max(0, Math.min(1, progress));
        const inv = 1 - p;
        let dx = 0;
        let dy = 32;
        let sx = 0.86;
        let sy = 0.86;

        if (originRect && typeof window !== "undefined") {
            const vw = window.innerWidth || 1200;
            const vh = window.innerHeight || 800;

            dx = originRect.left + originRect.width / 2 - vw / 2;
            dy = originRect.top + originRect.height / 2 - vh / 2;
            sx = Math.max(0.22, Math.min(0.9, originRect.width / Math.min(vw - 32, 500)));
            sy = Math.max(0.14, Math.min(0.9, originRect.height / Math.min(vh - 48, 540)));
        }

        const tx = (dx * inv).toFixed(1);
        const ty = (dy * inv).toFixed(1);
        const scaleX = (sx + (1 - sx) * p).toFixed(3);
        const scaleY = (sy + (1 - sy) * p).toFixed(3);

        return {
            opacity: p,
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scaleX}, ${scaleY})`,
        };
    }, [originRect, progress]);

    return {
        shouldRender: isOpen || phase !== "closed",
        phase,
        dialogStyle,
        backdropStyle: { opacity: Math.max(0, Math.min(1, progress)) },
    };
}
