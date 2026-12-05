import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import PhotoPending from '../components/common/PhotoPending.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import CustomerTrustSection from '../components/trust/CustomerTrustSection.jsx';
import GalleryLightbox from '../components/gallery/GalleryLightbox.jsx';
import { galleryImages } from '../data/gallery.js';
import { galleryWhatsAppMessage } from '../data/contactMessages.js';
import usePageMetadata from '../hooks/usePageMetadata.js';
import { createWhatsAppHref } from '../utils/whatsapp.js';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTriggerRef = useRef(null);
  const categories = [...new Set(
    galleryImages
      .map((image) => image.category)
      .filter((category) => typeof category === 'string' && category.trim()),
  )];
  const visibleImages = selectedCategory
    ? galleryImages.filter((image) => image.category === selectedCategory)
    : galleryImages;
  const activeImage =
    activeIndex === null ? null : (visibleImages[activeIndex] ?? null);
  const galleryEnquiryHref = createWhatsAppHref(galleryWhatsAppMessage);

  function closeLightbox() {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }

  usePageMetadata(
    'Gallery | DuroGuard Steel Doors',
    'View original DuroGuard showroom, door, and business photographs.',
  );

  return (
    <>
      <header className="gallery-hero">
        <img
          alt=""
          aria-hidden="true"
          className="gallery-hero__image"
          decoding="async"
          height={768}
          src="/images/banners/gallery-hero-banner.png"
          width={1024}
        />
        <Container className="gallery-hero__content">
          <div className="page-hero__copy">
            <p className="eyebrow page-hero__eyebrow">DuroGuard Steel Doors</p>
            <h1 className="page-hero__title">Gallery</h1>
            <p className="page-hero__description">
              Browse original DuroGuard product and business photographs. Images
              and captions are published only when supplied and verified.
            </p>
          </div>
        </Container>
      </header>
      <section
        aria-labelledby="gallery-content-title"
        className="page-section gallery-page"
      >
        <Container>
          <div className="gallery-page__heading">
            <SectionHeading
              as="h2"
              description="Only original DuroGuard photographs are displayed."
              id="gallery-content-title"
              title="Product and business photographs"
            />
            {categories.length > 0 ? (
              <div
                aria-label="Filter photographs by category"
                className="gallery-page__filters"
                role="group"
              >
                <button
                  aria-pressed={selectedCategory === ''}
                  className="gallery-page__filter"
                  onClick={() => setSelectedCategory('')}
                  type="button"
                >
                  All photos
                </button>
                {categories.map((category) => (
                  <button
                    aria-pressed={selectedCategory === category}
                    className="gallery-page__filter"
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    type="button"
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {visibleImages.length > 0 ? (
            <div className="gallery-page__grid">
              {visibleImages.map((image, index) => (
                <figure className="gallery-card" key={image.src}>
                  <button
                    aria-haspopup="dialog"
                    aria-label={`View photograph: ${image.alt}`}
                    className="gallery-card__trigger"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setActiveIndex(index);
                    }}
                    type="button"
                  >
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
                  </button>
                  {image.caption ? <figcaption>{image.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          ) : galleryImages.length === 0 ? (
            <PhotoPending label="No original DuroGuard product or business photographs have been supplied." />
          ) : (
            <p className="gallery-page__empty-filter">
              No photographs are available in this category.
            </p>
          )}

          <div className="gallery-page__enquiry">
            <div>
              <p className="eyebrow">Product enquiry</p>
              <h2>Interested in learning more?</h2>
            </div>
            <div className="button-group">
              <Button
                href={galleryEnquiryHref}
                rel="noreferrer"
                target="_blank"
                variant="accent"
              >
                <WhatsAppIcon aria-hidden="true" size={17} />
                WhatsApp Enquiry
                <ArrowUpRight aria-hidden="true" size={17} />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
      <CustomerTrustSection
        enquiryWhatsAppHref={galleryEnquiryHref}
        showEnquiryBanner={false}
        showPhotoPreview={false}
      />
      <GalleryLightbox
        currentIndex={activeIndex ?? 0}
        image={activeImage}
        onClose={closeLightbox}
        onNext={() => {
          if (visibleImages.length === 0) return;
          setActiveIndex((index) => ((index ?? 0) + 1) % visibleImages.length);
        }}
        onPrevious={() => {
          if (visibleImages.length === 0) return;
          setActiveIndex(
            (index) =>
              ((index ?? 0) - 1 + visibleImages.length) % visibleImages.length,
          );
        }}
        open={activeIndex !== null && Boolean(activeImage)}
        total={visibleImages.length}
      />
    </>
  );
}
