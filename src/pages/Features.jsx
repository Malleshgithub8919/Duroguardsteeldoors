import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import ContentSection from '../components/common/ContentSection.jsx';
import EnquiryBanner from '../components/home/EnquiryBanner.jsx';
import FeatureCard from '../components/common/FeatureCard.jsx';
import PageHero from '../components/common/PageHero.jsx';
import { approvedFeatures, pendingFeatureTopics } from '../data/features.js';
import usePageMetadata from '../hooks/usePageMetadata.js';

export default function Features() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#confirmed-features') {
      document
        .getElementById('confirmed-features')
        ?.scrollIntoView({ block: 'start' });
    }
  }, [hash]);

  usePageMetadata(
    'Features | DuroGuard Steel Doors',
    'Explore the security, weather-resistance, and durability features of DuroGuard Steel Doors.',
  );

  return (
    <>
      <header className="features-hero">
        <img
          alt="DuroGuard Steel Doors feature overview showing locking, weather protection, durability, smart locks, UV protection, and honeycomb panel construction."
          className="features-hero__image"
          decoding="async"
          height={768}
          src="/images/banners/features-hero-banner.png"
          width={1536}
        />
      </header>
      <PageHero
        description="Built for home security, weather resistance, and lasting durability."
        eyebrow="DuroGuard Features"
        title="Features & Benefits"
      >
        <Button to="/products" variant="accent">
          Explore Products
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </PageHero>

      {approvedFeatures.length > 0 ? (
        <ContentSection
          description="Key highlights across our steel door range."
          eyebrow="Key Features"
          id="confirmed-features"
          title="Steel Door Features"
        >
          <div className="features-showcase-grid">
            {approvedFeatures.map((feature) => (
              <FeatureCard feature={feature} key={feature.id} />
            ))}
          </div>
        </ContentSection>
      ) : null}

      {pendingFeatureTopics.length > 0 ? (
        <ContentSection
          description="These are proposed content topics for owner review, not confirmed product features or specifications."
          eyebrow="Owner confirmation"
          id="pending-features"
          title="Product information pending"
          tone={approvedFeatures.length > 0 ? 'white' : 'cream'}
        >
          <div className="features-grid">
            {pendingFeatureTopics.map((feature) => (
              <FeatureCard feature={feature} key={feature.id} pending />
            ))}
          </div>
          <p className="pending-note">
            No product specifications have been provided for publication.
            Fire-resistance, waterproof, security-rating, rust-resistance,
            thickness, and warranty claims will not be made without owner
            verification.
          </p>
        </ContentSection>
      ) : null}

      <EnquiryBanner />
    </>
  );
}
