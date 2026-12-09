"use client";
import { useEffect, useRef, useState } from "react";

const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;
const CHARS = "!@#$%^&*():{};|,.<>/?";

// Scrambles on hover. With decodeOnMount it also decodes once when it
// appears, which is how page titles arrive after a route change.
export default function HackerText({ text, className, decodeOnMount = false }) {
  const intervalRef = useRef(null);
  const [displayText, setDisplayText] = useState(text);

  const stopScramble = () => {
    clearInterval(intervalRef.current || undefined);
    intervalRef.current = null;
    setDisplayText(text);
  };

  // Hover takes its time; the arrival decode runs at twice the speed
  const scramble = (cycles = CYCLES_PER_LETTER) => {
    clearInterval(intervalRef.current || undefined);
    let pos = 0;

    intervalRef.current = setInterval(() => {
      const scrambled = text.split("")
        .map((char, index) => {
          if (pos / cycles > index) {
            return char;
          }

          const randomChar = CHARS[Math.floor(Math.random() * CHARS.length)];
          return randomChar;
        })
        .join("");

      setDisplayText(scrambled);
      pos++;

      if (pos >= text.length * cycles) {
        stopScramble();
      }
    }, SHUFFLE_TIME);
  };

  useEffect(() => {
    if (!decodeOnMount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    scramble(1);
    return () => clearInterval(intervalRef.current || undefined);
    // Runs once per mount; the text of a title does not change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span
      onMouseEnter={() => scramble()}
      className={className}
    >
      {/* Screen readers get the real text, never the scramble */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
