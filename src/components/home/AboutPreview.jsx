import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../common/Container.jsx';
import { homeContent } from '../../data/homepage.js';

export default function AboutPreview() {
  const { about } = homeContent;

  return (
    <section aria-labelledby="about-preview-title" className="home-section about-preview">
      <Container>
        <div className="about-preview__layout">
          <div className="about-preview__media">
            <img
              alt={about.image.alt}
              className="about-preview__image"
              decoding="async"
              height={about.image.height}
              loading="eager"
              sizes="(min-width: 1280px) 44vw, (min-width: 768px) 46vw, 100vw"
              src={about.image.src}
              width={about.image.width}
            />
          </div>
          <div className="about-preview__copy">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="about-preview__title" id="about-preview-title">
              {about.title}
            </h2>
            <p className="about-preview__lead">{about.lead}</p>
            {about.paragraphs.map((paragraph) => (
              <p className="about-preview__text" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <Link className="button button--primary about-preview__cta" to="/about">
              <span>About Us</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
