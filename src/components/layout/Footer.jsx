import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigationItems } from '../../data/navigation.js';
import { siteInfo } from '../../data/site.js';
import Container from '../common/Container.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__top">
        <div className="site-footer__brand">
          <Link className="brand-mark brand-mark--footer" to="/">
            <img
              alt=""
              aria-hidden="true"
              className="brand-mark__logo"
              decoding="async"
              height={44}
              src={siteInfo.logoSrc}
              width={44}
            />
            <span className="brand-mark__text">
              <span className="brand-mark__name">DUROGUARD</span>
              <span className="brand-mark__descriptor">DURABLE ✦ STRONG ✦ SECURE</span>
            </span>
          </Link>
          <p className="site-footer__tagline">
            Reach out directly for steel door enquiries or visit our showroom in
            Gurvaigudem.
          </p>
        </div>

        <div aria-label="Quick contact actions" className="site-footer__cta-group">
          <a
            aria-label={`Call DuroGuard Steel Doors at ${siteInfo.phoneDisplay}`}
            className="site-footer__cta site-footer__cta--primary"
            href={siteInfo.phoneHref}
          >
            <Phone aria-hidden="true" size={18} />
            <span>
              <small>Call Now</small>
              <strong>{siteInfo.phoneDisplay}</strong>
            </span>
          </a>
          <a
            className="site-footer__cta site-footer__cta--secondary"
            href={siteInfo.whatsappHref}
            rel="noreferrer"
            target="_blank"
          >
            <WhatsAppIcon aria-hidden="true" size={18} />
            <span>
              <small>WhatsApp</small>
              <strong>Enquire Online</strong>
            </span>
            <ArrowUpRight aria-hidden="true" className="site-footer__cta-arrow" size={16} />
          </a>
        </div>
      </Container>

      <Container className="site-footer__inner">
        <div className="site-footer__location">
          <h2 className="site-footer__heading">
            <MapPin aria-hidden="true" size={16} />
            <span>Showroom Address</span>
          </h2>
          <address className="site-footer__address-card">
            <span className="site-footer__address-en">{siteInfo.addressEnglish}</span>
            <span className="site-footer__address-te" lang="te">
              {siteInfo.addressTelugu}
            </span>
          </address>
        </div>

        <div className="site-footer__contact">
          <h2 className="site-footer__heading">Direct Contact</h2>
          <ul className="site-footer__contact-list">
            <li>
              <a className="site-footer__contact-link" href={siteInfo.phoneHref}>
                <span className="site-footer__icon-badge" aria-hidden="true">
                  <Phone size={16} />
                </span>
                <span>
                  <small>Phone</small>
                  <strong>{siteInfo.phoneDisplay}</strong>
                </span>
              </a>
            </li>
            <li>
              <a
                className="site-footer__contact-link"
                href={siteInfo.whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                <span className="site-footer__icon-badge" aria-hidden="true">
                  <WhatsAppIcon size={16} />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>{siteInfo.whatsappDisplay}</strong>
                </span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </li>
            <li>
              <a className="site-footer__contact-link" href={siteInfo.emailHref}>
                <span className="site-footer__icon-badge" aria-hidden="true">
                  <Mail size={16} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{siteInfo.emailDisplay}</strong>
                </span>
              </a>
            </li>
          </ul>
          <Link className="site-footer__page-link" to="/contact">
            <span>View contact page</span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>

        <nav aria-label="Footer navigation" className="site-footer__navigation">
          <h2 className="site-footer__heading">Explore</h2>
          <ul className="site-footer__nav-list">
            {navigationItems.map((item) => (
              <li key={item.to}>
                <Link className="site-footer__nav-link" to={item.to}>
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden="true" size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
