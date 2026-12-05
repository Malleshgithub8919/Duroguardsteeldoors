import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import PhotographyFallback from '../common/PhotographyFallback.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { galleryImages } from '../../data/gallery.js';

export default function GalleryPreview() {
  const previewImages = galleryImages.slice(0, 3);

  return (
    <section aria-labelledby="gallery-preview-title" className="home-section gallery-preview">
      <Container>
        <div className="home-section__heading-row">
          <SectionHeading
            as="h2"
            className="home-section__heading"
            description="A selection of original showroom, door, and business photographs."
            id="gallery-preview-title"
            title="The Gallery"
          />
          <Button to="/gallery" variant="secondary">
            View All Gallery
          </Button>
        </div>
        {previewImages.length > 0 ? (
          <div className="gallery-grid">
            {previewImages.map((image) => (
              <figure className="gallery-grid__item" key={image.src}>
                <img
                  alt={image.alt}
                  decoding="async"
                  height={image.height}
                  loading="lazy"
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                  src={image.src}
                  srcSet={image.srcSet}
                  width={image.width}
                />
                {image.caption ? <figcaption>{image.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        ) : (
          <div className="gallery-preview__empty">
            <PhotographyFallback
              label="Original gallery photographs have not been supplied."
              variant="gallery"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
