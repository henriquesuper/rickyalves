"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import RainWipe from "./RainWipe";

const EVENT = "ricky:rain-nav";
// Faster than the wake-up sequence: this is a door, not a scene
const WIPE_SPEED = 1.8;
// If the destination never shows up, lift the rain anyway
const HOLD_TIMEOUT_MS = 5000;
// Read by the explainer page, which then washes its own black away (see folha.html)
const ARRIVAL_KEY = "ricky:rain-arrival";

// The doors that open with code rain instead of the usual CRT cut.
// `document: true` marks a standalone HTML page, reached by a full page load.
const RAIN_ROUTES = {
  "/piano": {},
  "/research/hilbert16": { document: true },
};

export const isRainRoute = (path) => Object.hasOwn(RAIN_ROUTES, path);

// Ask for a rain navigation from anywhere (dock, terminal, links)
export const rainNavigate = (path) => {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { path } }));
};

// Rain covers the screen, the route changes behind the black, rain washes it away.
// phase: null (idle) | "in" (covering) | "hold" (black, navigating) | "out" (revealing)
export const useRainNav = () => {
  const [phase, setPhase] = useState(null);
  const targetRef = useRef(null);
  const busyRef = useRef(false);
  const router = useRouter();

  const leave = useCallback((path) => {
    if (RAIN_ROUTES[path]?.document) {
      // Fold the shell into the page snapshot, so header and dock stay under the black
      document.documentElement.dataset.rain = "1";
      try {
        sessionStorage.setItem(ARRIVAL_KEY, String(Date.now()));
      } catch {}
      window.location.assign(path);
    } else {
      router.push(path);
    }
  }, [router]);

  useEffect(() => {
    const onNav = (e) => {
      const path = e.detail.path;
      if (busyRef.current || path === window.location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        leave(path);
        return;
      }
      busyRef.current = true;
      targetRef.current = path;
      setPhase("in");
    };
    // Coming back with the browser's back button can restore this page still covered
    const onPageShow = (e) => {
      if (!e.persisted) return;
      delete document.documentElement.dataset.rain;
      busyRef.current = false;
      setPhase(null);
    };
    window.addEventListener(EVENT, onNav);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener(EVENT, onNav);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [leave]);

  // Stay black until the real page is up (not its loading screen), give it a
  // beat to paint, then reveal it. The rain should open straight onto the page.
  useEffect(() => {
    if (phase !== "hold") return;
    const started = Date.now();
    let settle;
    const poll = setInterval(() => {
      const ready = window.location.pathname === targetRef.current && !document.querySelector("[data-route-loading]");
      if (!ready && Date.now() - started < HOLD_TIMEOUT_MS) return;
      clearInterval(poll);
      settle = setTimeout(() => setPhase("out"), 150);
    }, 50);
    return () => {
      clearInterval(poll);
      clearTimeout(settle);
    };
  }, [phase]);

  const onWipeDone = useCallback(() => {
    if (phase === "in") {
      setPhase("hold");
      leave(targetRef.current);
    } else {
      busyRef.current = false;
      setPhase(null);
    }
  }, [phase, leave]);

  return { phase, onWipeDone };
};

export const RainNavOverlay = ({ phase, onWipeDone }) => {
  if (!phase) return null;
  return (
    <div aria-hidden="true" className={`rain-nav fixed inset-0 z-[150] ${phase === "hold" ? "bg-black" : ""}`}>
      {phase !== "hold" && <RainWipe key={phase} direction={phase} speed={WIPE_SPEED} onDone={onWipeDone} />}
    </div>
  );
};

// A plain link that opens its door with rain. New-tab clicks behave as usual.
export const RainLink = ({ href, className, children }) => (
  <a
    href={href}
    className={className}
    onClick={(e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      rainNavigate(href);
    }}
  >
    {children}
  </a>
);
