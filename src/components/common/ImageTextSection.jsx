import Container from './Container.jsx';
import SectionHeading from './SectionHeading.jsx';
import useScrollReveal from '../../hooks/useScrollReveal.js';

export default function ImageTextSection({
  id,
  eyebrow,
  title,
  description,
  media,
  mediaSide = 'left',
  children,
}) {
  const { ref, isVisible } = useScrollReveal();
  const className = [
    'image-text-section',
    `image-text-section--media-${mediaSide}`,
    'scroll-reveal',
    isVisible ? 'scroll-reveal--visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={className}
      id={id}
      ref={ref}
    >
      <Container className="image-text-section__layout">
        <div className="image-text-section__media">{media}</div>
        <div className="image-text-section__copy">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <SectionHeading
            as="h2"
            description={description}
            id={`${id}-heading`}
            title={title}
          />
          {children ? (
            <div className="image-text-section__body">{children}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
