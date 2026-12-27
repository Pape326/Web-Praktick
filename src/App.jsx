import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Competencies from './components/Competencies/Competencies';
import Support from './components/Support/Support';
import Expertise from './components/Expertise/Expertise';
import Tariffs from './components/Tariffs/Tariffs';
import FastTasks from './components/FastTasks/FastTasks';
import Team from './components/Team/Team';
import Cases from './components/Cases/Cases';
import Reviews from './components/Reviews/Reviews';
import Clients from './components/Clients/Clients';
import Faq from './components/Faq/Faq';
import Footer from './components/Footer/Footer';
import ContactForm from './components/ContactForm/ContactForm';
import ContactModal from './components/ContactModal/ContactModal';
import { closeModalStart, openModalStart } from './store/modalSlice';

// Используем query-параметр ?contact=open, чтобы не ломать относительные ./img/ пути
const isParamOpen = (search) => new URLSearchParams(search).get('contact') === 'open';

function LandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { phase, pushedHistory } = useSelector((s) => s.modal);
  const open = isParamOpen(location.search);
  const prevOpenRef = useRef(null);

  // Синхронизируем состояние модалки с URL и кнопкой «Назад» (History API)
  useEffect(() => {
    const prev = prevOpenRef.current;
    prevOpenRef.current = open;

    if (prev === null) {
      if (open) dispatch(openModalStart({ originRect: null, pushedHistory: false }));
      return;
    }

    if (prev === open) return;

    if (open && (phase === 'closed' || phase === 'closing')) {
      dispatch(openModalStart({ originRect: null, pushedHistory: false }));
    } else if (!open && (phase === 'open' || phase === 'opening')) {
      dispatch(closeModalStart());
    }
  }, [dispatch, open, phase]);

  const handleOpen = useCallback(
    (rect) => {
      const originRect = rect
        ? {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }
        : null;

      dispatch(openModalStart({ originRect, pushedHistory: true }));

      if (!open) {
        const params = new URLSearchParams(location.search);
        params.set('contact', 'open');
        navigate({
          pathname: location.pathname,
          search: `?${params}`,
          hash: location.hash,
        });
      }
    },
    [dispatch, location, navigate, open]
  );

  const handleClose = useCallback(() => {
    dispatch(closeModalStart());
    if (!open) return;

    if (pushedHistory) {
      navigate(-1);
      return;
    }

    const params = new URLSearchParams(location.search);
    params.delete('contact');
    const qs = params.toString();

    navigate(
      {
        pathname: location.pathname,
        search: qs ? `?${qs}` : '',
        hash: location.hash,
      },
      { replace: true }
    );
  }, [dispatch, location, navigate, open, pushedHistory]);

  return (
    <div className="page-wrapper">
      <Header />
      <main className="site-main">
        <Hero />
        <Competencies />
        <Support />
        <Expertise />
        <Tariffs onOpenModal={handleOpen} />
        <FastTasks />
        <Team />
        <Cases />
        <Reviews />
        <Clients />
        <Faq />
      </main>
      <Footer formSlot={<ContactForm mode="footer" />} />
      <ContactModal onClose={handleClose} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
