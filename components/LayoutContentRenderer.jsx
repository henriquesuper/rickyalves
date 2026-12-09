'use client';

import { useState, ViewTransition } from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import Footer from './Footer';
import SystemHeader from './Navigation/SystemHeader';
import CommandDock from './Navigation/CommandDock';
import WakeUp from './ui/WakeUp';
import { useRainNav, RainNavOverlay } from './ui/RainNav';

export default function LayoutContentRenderer({ children }) {
  const pathname = usePathname();

  // Rotas que devem ter layout limpo (sem header/footer)
  const cleanLayoutRoutes = ['/salmos', '/mobile-interface', '/apologetica', '/mateus', '/seep', '/daniel', '/firebase-quiz', '/presentation', '/escola-sabatina', '/lideranca'];
  const showNavbarAndFooter = !cleanLayoutRoutes.some(route => pathname?.startsWith(route));

  // Some doors (piano, the Hilbert16 explainer) open with code rain instead.
  // While it runs, the CRT cut and the scan beam stay out of the way.
  const rain = useRainNav();
  const raining = rain.phase !== null;
  const crt = showNavbarAndFooter && !raining;

  // Counts route changes inside the portfolio shell, so the scan beam
  // plays on navigation but never on the first load
  const [lastPathname, setLastPathname] = useState(pathname);
  const [navigations, setNavigations] = useState(0);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (!raining) setNavigations((n) => n + 1);
  }

  return (
    <MotionConfig reducedMotion="user">
      {showNavbarAndFooter && <SystemHeader />}
      {/* The shell (header, dock) stays put; only the "screen" changes.
          Keyed by route so the old page exits and the new one enters.
          Study and presentation routes share one key and never animate. */}
      <ViewTransition
        key={showNavbarAndFooter ? pathname : 'standalone'}
        enter={crt ? 'screen-in' : 'none'}
        exit={crt ? 'screen-out' : 'none'}
        default="none"
      >
        {children}
      </ViewTransition>
      {showNavbarAndFooter && (
        <>
          {navigations > 0 && <div key={navigations} aria-hidden="true" className="scan-beam" />}
          <CommandDock />
          <Footer />
          <WakeUp />
        </>
      )}
      <RainNavOverlay phase={rain.phase} onWipeDone={rain.onWipeDone} />
    </MotionConfig>
  );
}
