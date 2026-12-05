import Container from './Container.jsx';
import SectionHeading from './SectionHeading.jsx';
import useScrollReveal from '../../hooks/useScrollReveal.js';

export default function MissionVisionSection({ mission, vision }) {
  const { ref, isVisible } = useScrollReveal();
  const items = [mission, vision];
  const allApproved = items.every((item) => item.status === 'approved');
  const className = [
    'mission-vision-section',
    'scroll-reveal',
    isVisible ? 'scroll-reveal--visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      aria-labelledby="mission-vision-heading"
      className={className}
      ref={ref}
    >
      <Container>
        <p className="eyebrow">Our Direction</p>
        <SectionHeading
          as="h2"
          description={
            allApproved
              ? 'Built around strength, modern design, and customer confidence.'
              : 'These statements will be published after the business confirms them.'
          }
          id="mission-vision-heading"
          title="Mission & Vision"
        />
        <div className="mission-vision-grid">
          {items.map((item) => (
            <article className="mission-vision-card" key={item.title}>
              {item.status !== 'approved' ? (
                <p className="mission-vision-card__status">
                  Pending owner approval
                </p>
              ) : null}
              <h3>{item.title}</h3>
              <p>{item.message}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
