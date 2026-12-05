const featureTopics = [
  {
    id: 'multi-point-locking',
    title: 'Multi Point Locking',
    icon: 'lock',
    status: 'approved',
  },
  {
    id: 'eco-alternative',
    title: 'Eco Alternative',
    icon: 'leaf',
    status: 'approved',
  },
  {
    id: 'weather-proof',
    title: 'Weather Proof',
    icon: 'weather',
    status: 'approved',
  },
  {
    id: 'secure',
    title: 'Secure',
    icon: 'shieldCheck',
    status: 'approved',
  },
  {
    id: 'fire-resistant',
    title: 'Fire Resistant',
    icon: 'flame',
    status: 'approved',
  },
  {
    id: 'durable',
    title: 'Durable',
    icon: 'shield',
    status: 'approved',
  },
  {
    id: 'smart-lock',
    title: 'Smart Lock',
    icon: 'fingerprint',
    status: 'approved',
  },
  {
    id: 'uv-protected',
    title: 'UV Protected',
    icon: 'sun',
    status: 'approved',
  },
  {
    id: 'termite-proof',
    title: 'Termite Proof',
    icon: 'bugOff',
    status: 'approved',
  },
  {
    id: 'anti-corrosive',
    title: 'Anti Corrosive',
    icon: 'droplets',
    status: 'approved',
  },
  {
    id: 'non-duplicable-keys',
    title: 'Non Duplicable Keys',
    icon: 'keyRound',
    status: 'approved',
  },
  {
    id: 'honeycomb-door-panel',
    title: 'Door Panel with Honeycomb Material',
    icon: 'hexagon',
    status: 'approved',
  },
];

export const approvedFeatures = featureTopics.filter(
  (feature) => feature.status === 'approved' && feature.title?.trim(),
);

export const pendingFeatureTopics = featureTopics.filter(
  (feature) => feature.status !== 'approved' || !feature.title?.trim(),
);
