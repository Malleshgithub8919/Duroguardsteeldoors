import { siteInfo } from '../../data/site.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function WhatsAppFloatingButton() {
  return (
    <a
      aria-label={`Chat with ${siteInfo.name} on WhatsApp`}
      className="whatsapp-float"
      href={siteInfo.whatsappHref}
      rel="noreferrer"
      target="_blank"
      title="Chat on WhatsApp"
    >
      <WhatsAppIcon size={28} variant="mono" />
    </a>
  );
}
