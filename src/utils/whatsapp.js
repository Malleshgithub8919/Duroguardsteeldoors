import { siteInfo } from '../data/site.js';

export function createWhatsAppHref(message) {
  return `${siteInfo.whatsappHref}?text=${encodeURIComponent(message)}`;
}
