import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import Container from '../components/common/Container.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ContactRequestForm from '../components/contact/ContactRequestForm.jsx';
import ShowroomMapSection from '../components/home/ShowroomMapSection.jsx';
import TestimonialsSection from '../components/trust/TestimonialsSection.jsx';
import { siteInfo } from '../data/site.js';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function Contact() {
  usePageMetadata(
    'Contact | DuroGuard Steel Doors',
    'Contact DuroGuard Steel Doors, find the showroom on Google Maps, view available reviews, or send a booking or order enquiry.',
  );

  return (
    <>
      <header className="contact-hero">
        <img
          alt=""
          aria-hidden="true"
          className="contact-hero__image"
          decoding="async"
          height={768}
          src="/images/banners/contact-hero-banner.png"
          width={2048}
        />
      </header>
      <section className="page-section">
        <Container className="contact-page">
          <SectionHeading
            as="h1"
            description="Call us or visit DuroGuard Steel Doors."
            title="Contact Us"
          />
          <div className="contact-page__details">
            <a className="contact-page__detail" href={siteInfo.phoneHref}>
              <span className="contact-page__detail-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <span>
                <small>Phone</small>
                <strong>{siteInfo.phoneDisplay}</strong>
              </span>
            </a>
            <a
              aria-label={`Call ${siteInfo.phoneDisplaySecondary}`}
              className="contact-page__detail"
              href={siteInfo.phoneHrefSecondary}
            >
              <span className="contact-page__detail-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <span>
                <small>Alternate phone</small>
                <strong>{siteInfo.phoneDisplaySecondary}</strong>
              </span>
            </a>
            <a className="contact-page__detail" href={siteInfo.emailHref}>
              <span className="contact-page__detail-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span>
                <small>Email</small>
                <strong>{siteInfo.emailDisplay}</strong>
              </span>
            </a>
            <address className="contact-page__address">
              <span className="contact-page__detail-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <span>
                <span>{siteInfo.addressEnglish}</span>
                <span lang="te">{siteInfo.addressTelugu}</span>
              </span>
            </address>
          </div>
          <Button href={siteInfo.phoneHref}>Call Now</Button>
          <ContactRequestForm />
        </Container>
      </section>
      <ShowroomMapSection />
      <section aria-labelledby="contact-reviews-title" className="contact-reviews page-section">
        <Container>
          <div className="contact-reviews__heading">
            <div>
              <p className="eyebrow">Customer feedback</p>
              <SectionHeading
                as="h2"
                description="Read available feedback on Google Maps. We publish customer comments only with approval."
                id="contact-reviews-title"
                title="Customer Reviews"
              />
            </div>
            <Button
              href={siteInfo.googleReviewsHref}
              rel="noreferrer"
              target="_blank"
              variant="secondary"
            >
              <span>View Google Maps reviews</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </Button>
          </div>
          <TestimonialsSection showHeading={false} />
        </Container>
      </section>
    </>
  );
}
