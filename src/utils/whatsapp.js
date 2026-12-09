import { siteInfo } from '../data/site.js';

export function createWhatsAppHref(message) {
  const whatsappUrl = new URL(siteInfo.whatsappHref);
  whatsappUrl.searchParams.set('text', message);
  return whatsappUrl.toString();
}
