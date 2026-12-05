import Container from './Container.jsx';
import SectionHeading from './SectionHeading.jsx';
import useScrollReveal from '../../hooks/useScrollReveal.js';

export default function ContentSection({
  id,
  eyebrow,
  title,
  description,
  tone = 'cream',
  children,
}) {
  const { ref, isVisible } = useScrollReveal();
  const className = [
    'content-section',
    `content-section--${tone}`,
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
      <Container>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <SectionHeading
          as="h2"
          description={description}
          id={`${id}-heading`}
          title={title}
        />
        {children ? <div className="content-section__body">{children}</div> : null}
      </Container>
    </section>
  );
}
