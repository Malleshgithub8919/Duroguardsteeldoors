import Container from './Container.jsx';

export default function PageHero({
  eyebrow,
  title,
  description,
  media,
  children,
}) {
  const innerClassName = [
    'page-hero__inner',
    media ? 'page-hero__inner--media' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className="page-hero">
      <Container className={innerClassName}>
        <div className="page-hero__copy">
          {eyebrow ? (
            <p className="eyebrow page-hero__eyebrow">{eyebrow}</p>
          ) : null}
          <h1 className="page-hero__title">{title}</h1>
          {description ? (
            <p className="page-hero__description">{description}</p>
          ) : null}
          {children ? (
            <div className="page-hero__actions">{children}</div>
          ) : null}
        </div>
        {media ? <div className="page-hero__media">{media}</div> : null}
      </Container>
    </header>
  );
}
