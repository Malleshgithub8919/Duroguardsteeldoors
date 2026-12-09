import { useEffect, useState } from 'react';
import { homeHeroSlides } from '../../data/homepage.js';

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const activeSlide = homeHeroSlides[activeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || homeHeroSlides.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % homeHeroSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <section
      aria-labelledby="home-hero-title"
      aria-roledescription="carousel"
      className="home-hero"
    >
      <h1 className="sr-only" id="home-hero-title">
        DuroGuard Steel Doors — Stronger Security. Elegant Design.
      </h1>
      <div className="home-hero__banner-wrap">
        <img
          alt={activeSlide.alt}
          className="home-hero__banner"
          decoding="async"
          fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
          height={activeSlide.height}
          key={activeSlide.src}
          src={activeSlide.src}
          width={activeSlide.width}
        />
      </div>
    </section>
  );
}
