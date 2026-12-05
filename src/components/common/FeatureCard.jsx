import {
  BugOff,
  CloudRain,
  Droplets,
  Fingerprint,
  Flame,
  Hexagon,
  KeyRound,
  Leaf,
  Lock,
  Shield,
  ShieldCheck,
  Sun,
} from 'lucide-react';

const FEATURE_ICONS = {
  lock: Lock,
  leaf: Leaf,
  weather: CloudRain,
  shieldCheck: ShieldCheck,
  flame: Flame,
  shield: Shield,
  fingerprint: Fingerprint,
  sun: Sun,
  bugOff: BugOff,
  droplets: Droplets,
  keyRound: KeyRound,
  hexagon: Hexagon,
};

export default function FeatureCard({ feature, pending = false }) {
  const Icon = FEATURE_ICONS[feature.icon] ?? ShieldCheck;

  return (
    <article
      className={`feature-card${pending ? ' feature-card--pending' : ''}`}
    >
      {pending ? (
        <p className="feature-card__status">Awaiting owner confirmation</p>
      ) : (
        <span aria-hidden="true" className="feature-card__icon">
          <Icon size={22} strokeWidth={1.9} />
        </span>
      )}
      <h3>{feature.title}</h3>
      {feature.description ? <p>{feature.description}</p> : null}
    </article>
  );
}
