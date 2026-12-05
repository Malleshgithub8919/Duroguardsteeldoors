export default function SectionHeading({
  as: Heading = 'h2',
  id,
  title,
  description,
  className = '',
}) {
  const classes = ['section-heading', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <Heading className="section-heading__title" id={id}>
        {title}
      </Heading>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}
