'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: a roof outline over a play triangle on a flat saffron tile (same drawing as public/brand/parivar-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="pv-logo__mark">
      <rect width="64" height="64" rx="14" fill="#b34c12" />
      <path d="M10 31 32 12 54 31" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 29v20l17-10z" fill="#9bc1a0" />
      <rect x="14" y="52" width="36" height="3" rx="1.5" fill="#ffffff" opacity="0.6" />
    </svg>
  );
}

/** Parivar IPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Parivar IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Parivar</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
