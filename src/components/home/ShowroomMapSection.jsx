import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { siteInfo } from '../../data/site.js';

export default function ShowroomMapSection() {
  return (
    <section
      aria-labelledby="showroom-map-title"
      className="home-section showroom-map"
      id="location-map"
    >
      <Container>
        <div className="home-section__heading-row">
          <div>
            <p className="eyebrow">Visit Our Showroom</p>
            <SectionHeading
              as="h2"
              className="home-section__heading"
              description="Locate DuroGuard Steel Doors on Eluru Road, Gurvaigudem."
              id="showroom-map-title"
              title="Find Us on Google Maps"
            />
          </div>
          <Button
            href={siteInfo.mapHref}
            rel="noreferrer"
            target="_blank"
            variant="secondary"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight aria-hidden="true" size={17} />
          </Button>
        </div>

        <div className="showroom-map__layout">
          <div className="showroom-map__card">
            <div className="showroom-map__badge">
              <MapPin aria-hidden="true" size={20} />
              <span>Showroom Location</span>
            </div>
            <h3>{siteInfo.name}</h3>
            <address className="showroom-map__address">
              <span>{siteInfo.addressEnglish}</span>
              <span className="showroom-map__address-te" lang="te">
                {siteInfo.addressTelugu}
              </span>
            </address>
            <div className="showroom-map__actions">
              <Button href={siteInfo.phoneHref}>
                <Phone aria-hidden="true" size={17} />
                <span>Call {siteInfo.phoneDisplay}</span>
              </Button>
              <Button
                href={siteInfo.mapHref}
                rel="noreferrer"
                target="_blank"
                variant="secondary"
              >
                <span>Directions</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </Button>
            </div>
          </div>

          <div className="showroom-map__frame-wrap">
            <iframe
              allowFullScreen
              className="showroom-map__frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={siteInfo.mapEmbedSrc}
              title="DuroGuard Steel Doors showroom location on Google Maps"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
