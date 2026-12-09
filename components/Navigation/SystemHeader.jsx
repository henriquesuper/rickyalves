"use client";
import React, { useState, useEffect } from "react";
import HackerText from "../ui/HackerText";
import { getLAStatus } from "@/lib/la-status";
import Link from "next/link";
import { usePathname } from "next/navigation";

const STATUS_STYLES = {
  uplink: {
    label: "UPLINK_OPEN",
    text: "text-green-500",
    dot: "bg-green-500 shadow-[0_0_5px_#22c55e] animate-pulse",
  },
  sabbath: {
    label: "SABBATH_MODE",
    text: "text-violet-400",
    // A resting light: steady, no pulse
    dot: "bg-violet-400 shadow-[0_0_5px_#a78bfa]",
  },
  async: {
    label: "ASYNC_MODE",
    text: "text-amber-400",
    dot: "bg-amber-400 shadow-[0_0_5px_#fbbf24] animate-pulse",
  },
};

const TYPE_MS = 35;
const MAX_PATH_CHARS = 24;

// The route as a working directory: "/research" reads as RESEARCH after "~/RICKY_ALVES/".
const pathLabel = (pathname) =>
  (pathname || "/").replace(/^\/+|\/+$/g, "").toUpperCase().slice(0, MAX_PATH_CHARS);

// Retypes the label whenever it changes, like a `cd`: backspace down to
// what the old and new paths share, then type the rest.
const useTypedPath = (target) => {
  const [typed, setTyped] = useState(target);

  useEffect(() => {
    if (typed === target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      if (reduced) setTyped(target);
      else setTyped(target.startsWith(typed) ? target.slice(0, typed.length + 1) : typed.slice(0, -1));
    }, reduced ? 0 : TYPE_MS);
    return () => clearTimeout(timer);
  }, [typed, target]);

  return { typed, typing: typed !== target };
};

const SystemHeader = () => {
  const [laStatus, setLaStatus] = useState(null);
  const pathname = usePathname();
  const { typed, typing } = useTypedPath(pathLabel(pathname));

  useEffect(() => {
    const update = () => setLaStatus(getLAStatus());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  const style = laStatus ? STATUS_STYLES[laStatus.mode] : null;

  return (
    <div data-shell="portfolio" className="fixed top-0 left-0 right-0 z-50 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-8 flex justify-between items-start pointer-events-none bg-linear-to-b from-black/90 via-black/60 to-transparent">

      {/* Root Access / Logo */}
      <Link
        href="/"
        aria-label="Ricky Alves home"
        onClick={(event) => {
          if (pathname === "/") {
            event.preventDefault();
            scrollToTop();
          }
        }}
        className="pointer-events-auto group flex items-center gap-2 font-mono text-sm text-white/80 hover:text-green-400 transition-colors bg-black/60 backdrop-blur-sm px-3 py-1 rounded border border-white/10 hover:border-green-500/30 focus-visible:outline-2 focus-visible:outline-green-400"
      >
        <span className="text-green-500 font-bold text-lg">~/</span>
        <span className="hidden md:inline-block">
          <HackerText text="RICKY_ALVES" />
        </span>
        {(typed || typing) && (
          <span className="flex items-center text-green-400">
            <span className="hidden md:inline text-white/40">/</span>
            {typed}
            {typing && <span className="ml-0.5 inline-block h-3.5 w-1.5 bg-green-400" />}
          </span>
        )}
      </Link>

      {/* Availability Status / Los Angeles Clock */}
      {style && (
        <div className="flex flex-col items-end gap-1">
          <div
            className={`flex items-center gap-2 font-mono text-xs bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 ${style.text}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${style.dot}`}></div>
            <span>{style.label}</span>
          </div>
          <div className="font-mono text-xs text-neutral-400">
            LOS_ANGELES {laStatus.time} PT
          </div>
        </div>
      )}

    </div>
  );
};

export default SystemHeader;
