import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import EnquiryBanner from '../home/EnquiryBanner.jsx';
import TestimonialsSection from './TestimonialsSection.jsx';
import { approvedBenefits } from '../../data/benefits.js';
import { trustPreviewImages } from '../../data/gallery.js';
import { siteInfo } from '../../data/site.js';

export default function CustomerTrustSection({
  enquiryWhatsAppHref,
  showEnquiryBanner = true,
  showPhotoPreview = true,
}) {
  const previewImages = showPhotoPreview ? trustPreviewImages : [];

  return (
    <section
      aria-labelledby="customer-trust-title"
      className={`customer-trust${showEnquiryBanner ? '' : ' customer-trust--no-banner'}`}
    >
      <Container>
        <div className="customer-trust__intro">
          <p className="eyebrow">About the business</p>
          <h2 id="customer-trust-title">DuroGuard Steel Doors</h2>
          <p>Business location:</p>
          <address>{siteInfo.addressEnglish}</address>
        </div>

        <div className="customer-trust__details">
          <div className="customer-trust__quality">
            <p className="eyebrow">Why Choose DUROGUARD?</p>
            <h3>Strong. Stylish. Secure.</h3>
            {approvedBenefits.length > 0 ? (
              <ul>
                {approvedBenefits.map((benefit) => (
                  <li key={benefit.id}>
                    <strong>{benefit.title}</strong>
                    {benefit.description ? <p>{benefit.description}</p> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                Product quality information is not yet available for publication.
              </p>
            )}
          </div>

          {previewImages.length > 0 ? (
            <div className="customer-trust__photos">
              <h3>DuroGuard Showroom</h3>
              <div className="customer-trust__photo-grid">
                {previewImages.map((image) => (
                  <figure key={image.src}>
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
              <Button to="/gallery" variant="text">
                View all photographs
              </Button>
            </div>
          ) : null}
        </div>

        <TestimonialsSection />
      </Container>
      {showEnquiryBanner ? <EnquiryBanner whatsappHref={enquiryWhatsAppHref} /> : null}
    </section>
  );
}
