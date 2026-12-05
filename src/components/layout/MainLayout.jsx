import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import IntroSplash from './IntroSplash.jsx';
import WhatsAppFloatingButton from '../common/WhatsAppFloatingButton.jsx';

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return undefined;
    }

    const main = mainRef.current;
    if (!main) {
      return undefined;
    }

    const targets = main.querySelectorAll(
      'section:not(.scroll-reveal), article:not(.scroll-reveal), header:not(.scroll-reveal), img:not(.scroll-image)',
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              entry.target.matches('img')
                ? 'scroll-image--visible'
                : 'scroll-reveal--visible',
            );
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    targets.forEach((target) => {
      target.classList.add(target.matches('img') ? 'scroll-image' : 'scroll-reveal');
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove(
          'scroll-reveal',
          'scroll-reveal--visible',
          'scroll-image',
          'scroll-image--visible',
        );
      });
    };
  }, [pathname]);

  return (
    <>
      <IntroSplash />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main className="main-content" id="main-content" ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
