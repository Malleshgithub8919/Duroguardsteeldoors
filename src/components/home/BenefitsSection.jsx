import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { aboutPageContent } from '../../data/about.js';
import { approvedBenefits } from '../../data/benefits.js';

export default function BenefitsSection() {
  const { promise } = aboutPageContent;

  return (
    <section
      aria-labelledby="benefits-title"
      className="home-section benefits-section"
      id="features"
    >
      <Container>
        <div className="benefits-section__layout">
          <div>
            <p className="eyebrow">Strong. Stylish. Secure.</p>
            <SectionHeading
              as="h2"
              className="benefits-section__heading"
              id="benefits-title"
              title="Why Choose DUROGUARD?"
            />
            {approvedBenefits.length > 0 ? (
              <ul className="benefit-list">
                {approvedBenefits.map((benefit) => (
                  <li className="benefit-list__item" key={benefit.id}>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>{benefit.title}</span>
                    {benefit.description ? <p>{benefit.description}</p> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="benefits-section__pending">
                Product benefits will be added after the business approves the
                supporting information.
              </p>
            )}
            <Button
              className="benefits-section__link"
              to="/features#confirmed-features"
              variant="text"
            >
              Explore Features
              <ArrowUpRight aria-hidden="true" size={17} />
            </Button>
          </div>
          <div className="benefits-section__review">
            <span>{promise.eyebrow}</span>
            <h3>{promise.title}</h3>
            <p>{promise.description}</p>
            <p className="benefits-section__promise-cta">{promise.ctaNote}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
