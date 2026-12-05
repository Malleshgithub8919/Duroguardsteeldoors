export default function PhotographyFallback({
  label = 'Original DuroGuard photography has not been supplied.',
  variant = 'hero',
}) {
  return (
    <div
      aria-label={`${label} Abstract colour-block fallback, not a photograph.`}
      className={`photo-fallback photo-fallback--${variant}`}
      role="img"
    >
      <div aria-hidden="true" className="photo-fallback__art">
        <div className="photo-fallback__panel">
          <span className="photo-fallback__inset" />
          <span className="photo-fallback__handle" />
          <span className="photo-fallback__accent" />
        </div>
      </div>
      <p className="photo-fallback__label">{label}</p>
    </div>
  );
}
