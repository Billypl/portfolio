import { useState, useEffect } from "react";

/** The ghost keeps the old text until erasing ends, so it tells the phases apart. */
function getPhase(text, display, ghostText) {
  if (ghostText !== text) return "erasing";
  return display === text ? "idle" : "typing";
}

function getStepDelay(mode, speed, length) {
  return mode === "normalized"
    ? Math.max(1, Math.round(speed / (length || 1)))
    : speed;
}

/**
 * Typewriter
 * Kasuje aktualny tekst znak po znaku, potem pisze nowy.
 * Szerokość kontenera jest stabilna – trzymana przez niewidoczny ghost tekstu.
 *
 * @param {string}  text               - tekst do wyświetlenia
 *
 * @param {"fixed"|"normalized"} [mode="fixed"]
 *   "fixed":      stała prędkość per litera – dłuższy tekst = dłuższa animacja
 *   "normalized": stały łączny czas – prędkość skaluje się do długości tekstu
 *
 * @param {number}  [eraseSpeed=35]
 *   "fixed":      ms na literę podczas kasowania
 *   "normalized": łączny czas kasowania (ms), np. 400 = zawsze ~0.4s
 *
 * @param {number}  [typeSpeed=55]
 *   "fixed":      ms na literę podczas pisania
 *   "normalized": łączny czas pisania (ms), np. 600 = zawsze ~0.6s
 *
 * @param {boolean} [cursor=true]      - czy pokazywać migający kursor
 */
export function Typewriter({
  text,
  mode = "fixed",
  eraseSpeed = 35,
  typeSpeed = 55,
  cursor = true,
}) {
  const [display, setDisplay] = useState(text);
  const [ghostText, setGhostText] = useState(text);

  const phase = getPhase(text, display, ghostText);
  const delay = phase === "erasing"
    ? getStepDelay(mode, eraseSpeed, ghostText.length)
    : getStepDelay(mode, typeSpeed, text.length);

  // Each run performs one step; the state change schedules the next one.
  useEffect(() => {
    if (phase === "idle") return;

    const timer = setTimeout(() => {
      if (phase === "typing") {
        setDisplay(text.slice(0, display.length + 1));
        return;
      }
      const remaining = display.slice(0, -1);
      setDisplay(remaining);
      if (remaining === "") setGhostText(text);
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, display, text, delay]);

  return (
    <span style={{ position: "relative", display: "inline-block" }}>

      {/* Ghost – trzyma szerokość kontenera, niewidoczny */}
      <span style={{ visibility: "hidden", whiteSpace: "nowrap" }}>
        {ghostText}
      </span>

      {/* Animowany tekst – leży na ghostcie absolutnie */}
      <span style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }}>
        {display}
        {cursor && (
          <span style={{
            opacity: phase === "idle" ? 0 : 0.6,
            transition: "opacity 0.2s",
            marginLeft: "1px",
          }}>
            |
          </span>
        )}
      </span>

    </span>
  );
}
