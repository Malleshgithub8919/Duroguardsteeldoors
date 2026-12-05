import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import FeatureCard from '../common/FeatureCard.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { approvedFeatures } from '../../data/features.js';

export default function FeaturesPreview() {
  if (approvedFeatures.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="home-features-title"
      className="home-section features-preview"
    >
      <Container>
        <div className="home-section__heading-row">
          <div>
            <p className="eyebrow">Key Features</p>
            <SectionHeading
              as="h2"
              className="home-section__heading"
              description="Built for everyday protection, weather resistance, and lasting performance."
              id="home-features-title"
              title="Steel Door Features"
            />
          </div>
          <Button to="/features#confirmed-features" variant="secondary">
            View All Features
          </Button>
        </div>

        <div className="features-showcase-grid">
          {approvedFeatures.map((feature) => (
            <FeatureCard feature={feature} key={feature.id} />
          ))}
        </div>
      </Container>
    </section>
  );
}
