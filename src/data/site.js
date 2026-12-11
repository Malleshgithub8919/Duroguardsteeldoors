const mapQuery =
  'Gangamma Temple, Eluru Road, Gurvaigudem, Jangareddygudem, Andhra Pradesh 534447';
const reviewsQuery = `DuroGuard Steel Doors reviews, ${mapQuery}`;
const whatsappGreeting =
  'Hello! I’m interested in DuroGuard Steel Doors. Please share more details.';

export const siteInfo = {
  name: 'DuroGuard Steel Doors',
  logoSrc: '/images/logos/duroguard-emblem.jpg',
  phoneDisplay: '77298 16999',
  phoneHref: 'tel:+917729816999',
  phoneDisplaySecondary: '88860 45434',
  phoneHrefSecondary: 'tel:+918886045434',
  emailDisplay: 'duroguardjangareddygudem@gmail.com',
  emailHref: 'mailto:duroguardjangareddygudem@gmail.com',
  whatsappDisplay: '77318 26999',
  whatsappHref: `https://wa.me/917731826999?text=${encodeURIComponent(whatsappGreeting)}`,
  addressEnglish:
    'Near Gangamma Temple (Ramulavari Gudi), Eluru Road, Gurvaigudem – 534 447, Jangareddygudem Mandal, Eluru District, Andhra Pradesh, India.',
  addressTelugu:
    'రాములవారి గుడి – గంగానమ్మ గుడి దగ్గర, ఏలూరు రోడ్, గుర్వాయిగూడెం – 534 447, జంగారెడ్డిగూడెం మండలం, ఏలూరు జిల్లా.',
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  googleReviewsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(reviewsQuery)}`,
  mapEmbedSrc: `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
};
