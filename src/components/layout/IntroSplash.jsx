import { useEffect, useState } from 'react';
import { siteInfo } from '../../data/site.js';

const introSessionKey = 'duroguard-intro-shown';

function shouldShowIntro() {
  return (
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    window.sessionStorage.getItem(introSessionKey) !== 'true'
  );
}

export default function IntroSplash() {
  const [isVisible, setIsVisible] = useState(shouldShowIntro);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    window.sessionStorage.setItem(introSessionKey, 'true');
    const fadeTimer = window.setTimeout(() => setIsLeaving(true), 2650);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      aria-label="DUROGUARD Steel Doors"
      className={`intro-splash${isLeaving ? ' intro-splash--leaving' : ''}`}
      role="status"
    >
      <div aria-hidden="true" className="intro-splash__aura" />
      <div aria-hidden="true" className="intro-splash__particles">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="intro-splash__content">
        <div className="intro-splash__logo-frame">
          <img
            alt=""
            aria-hidden="true"
            className="intro-splash__logo"
            decoding="async"
            fetchPriority="high"
            height={512}
            src={siteInfo.logoSrc}
            width={512}
          />
        </div>
        <div className="intro-splash__brand">
          <h1 className="intro-splash__name">DUROGUARD</h1>
          <p className="intro-splash__tagline">DURABLE ✦ STRONG ✦ SECURE</p>
        </div>
      </div>
    </div>
  );
}
