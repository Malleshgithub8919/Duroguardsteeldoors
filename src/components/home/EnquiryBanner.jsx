import { ArrowUpRight, Phone } from 'lucide-react';
import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { siteInfo } from '../../data/site.js';

export default function EnquiryBanner({ whatsappHref = siteInfo.whatsappHref }) {
  return (
    <section aria-labelledby="enquiry-banner-title" className="enquiry-banner">
      <Container className="enquiry-banner__inner">
        <div className="enquiry-banner__copy">
          <p className="eyebrow">Let’s talk</p>
          <h2 id="enquiry-banner-title">Questions about DuroGuard?</h2>
          <p>Contact us directly for product enquiries.</p>
        </div>
        <div className="enquiry-banner__actions">
          <Button
            aria-label={`Call Now, ${siteInfo.phoneDisplay}`}
            className="enquiry-banner__button"
            href={siteInfo.phoneHref}
          >
            <Phone aria-hidden="true" size={17} />
            <span>
              <strong>Call Now</strong>
              <small>{siteInfo.phoneDisplay}</small>
            </span>
          </Button>
          <Button
            aria-label={`WhatsApp Enquiry, ${siteInfo.whatsappDisplay}`}
            className="enquiry-banner__button"
            href={whatsappHref}
            rel="noreferrer"
            target="_blank"
            variant="secondary"
          >
            <WhatsAppIcon aria-hidden="true" size={17} />
            <span>
              <strong>WhatsApp Enquiry</strong>
              <small>{siteInfo.whatsappDisplay}</small>
            </span>
          </Button>
          <Button to="/contact" variant="text">
            Contact Us
            <ArrowUpRight aria-hidden="true" size={17} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
