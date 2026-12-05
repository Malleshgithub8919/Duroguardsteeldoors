import { CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import ContentSection from '../components/common/ContentSection.jsx';
import EnquiryBanner from '../components/home/EnquiryBanner.jsx';
import ImageTextSection from '../components/common/ImageTextSection.jsx';
import MissionVisionSection from '../components/common/MissionVisionSection.jsx';
import PageHero from '../components/common/PageHero.jsx';
import PhotoPending from '../components/common/PhotoPending.jsx';
import { aboutPageContent } from '../data/about.js';
import { approvedBenefits } from '../data/benefits.js';
import { aboutHeroImage, galleryImages } from '../data/gallery.js';
import { siteInfo } from '../data/site.js';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function About() {
  const approvedPhotos = galleryImages.filter(
    (image) => image.src && image.alt?.trim(),
  );
  const { hero, story, mission, vision, promise } = aboutPageContent;

  usePageMetadata(
    'About Us | DuroGuard Steel Doors',
    'Welcome to DUROGUARD – Durable, Strong & Secure. Explore premium steel doors, designer main entrance doors, and wood-finish steel doors.',
  );

  return (
    <>
      <PageHero
        description={hero.description}
        eyebrow={hero.eyebrow}
        media={
          <img
            alt={hero.image.alt}
            className="about-page__hero-image"
            decoding="async"
            height={hero.image.height}
            loading="eager"
            sizes="(min-width: 768px) 40vw, 100vw"
            src={hero.image.src}
            width={hero.image.width}
          />
        }
        title={hero.title}
      >
        <Button to="/products" variant="accent">
          Explore Products
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </PageHero>

      <ImageTextSection
        eyebrow={story.eyebrow}
        id="about-introduction"
        media={
          <img
            alt={aboutHeroImage.alt}
            className="about-page__story-image"
            decoding="async"
            height={aboutHeroImage.height}
            loading="lazy"
            sizes="(min-width: 768px) 44vw, 100vw"
            src={aboutHeroImage.src}
            srcSet={aboutHeroImage.srcSet}
            width={aboutHeroImage.width}
          />
        }
        mediaSide="right"
        title={story.title}
      >
        <div className="about-story__copy">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </ImageTextSection>

      <MissionVisionSection mission={mission} vision={vision} />

      <ContentSection
        description="Explore what defines every steel door collection at our showroom."
        eyebrow="Why DUROGUARD"
        id="why-choose-duroguard"
        title="Why Choose DUROGUARD?"
        tone="white"
      >
        <ul className="about-why-grid">
          {approvedBenefits.map((benefit) => (
            <li className="about-why-card" key={benefit.id}>
              <CheckCircle2 aria-hidden="true" size={20} />
              <span>{benefit.title}</span>
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection
        description={promise.description}
        eyebrow={promise.eyebrow}
        id="our-promise"
        title={promise.title}
        tone="white"
      >
        <div className="about-promise-card">
          <p className="about-promise-card__lead">{promise.ctaNote}</p>
          <address className="about-promise-card__address">
            <span>{siteInfo.addressEnglish}</span>
            <span lang="te">{siteInfo.addressTelugu}</span>
          </address>
          <div className="button-group">
            <Button to="/products">Explore Products</Button>
            <Button to="/gallery" variant="secondary">
              View Gallery
            </Button>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        description="Browse original showroom, door, and business photographs from DUROGUARD."
        eyebrow="Original photography"
        id="about-photography"
        title="Showroom & Door Photography"
        tone="white"
      >
        {approvedPhotos.length > 0 ? (
          <div className="about-photo-grid">
            {approvedPhotos.map((image) => (
              <figure className="about-photo-grid__item" key={image.src}>
                <img
                  alt={image.alt}
                  decoding="async"
                  height={image.height}
                  loading="lazy"
                  sizes={image.sizes}
                  src={image.src}
                  srcSet={image.srcSet}
                  width={image.width}
                />
                {image.caption ? (
                  <figcaption>{image.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        ) : (
          <PhotoPending label="Original DuroGuard product photographs have not been supplied." />
        )}
        <Button className="about-photo-grid__cta" to="/products" variant="secondary">
          Explore Products
        </Button>
      </ContentSection>

      <EnquiryBanner />
    </>
  );
}
