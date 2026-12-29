import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

const scramble = (text) =>
  text.split("").map((char) => (char === " " ? " " : randomChar()));

const replaceAt = (chars, index, char) =>
  chars.map((current, i) => (i === index ? char : current));

/**
 * SlotMachine
 * Każda litera losuje kilka razy, potem zatrzymuje się na docelowej.
 * Litery po lewej zatrzymują się wcześniej niż te po prawej.
 *
 * @param {string}  text          - tekst do wyświetlenia
 * @param {number}  [steps=8]     - ile razy każda litera się "przemieszuje"
 * @param {number}  [interval=40] - ms między każdym przemieszaniem (ms)
 * @param {number}  [stagger=15]  - dodatkowe opóźnienie per litera (ms)
 */
export function SlotMachine({ text, ...options }) {
  // The key remounts the reel, so every text change starts a fresh spin.
  return <Reel key={text} text={text} {...options} />;
}

function Reel({ text, steps = 8, interval = 40, stagger = 15 }) {
  const [chars, setChars] = useState(() => scramble(text));

  useEffect(() => {
    const timers = text.split("").map((targetChar, i) => {
      if (targetChar === " ") return null;

      let count = 0;
      const timer = setInterval(() => {
        count++;
        const isDone = count >= steps + i;
        if (isDone) clearInterval(timer);
        const nextChar = isDone ? targetChar : randomChar();
        setChars((prev) => replaceAt(prev, i, nextChar));
      }, interval + i * stagger);
      return timer;
    });

    return () => timers.forEach(clearInterval);
  }, [text, steps, interval, stagger]);

  return (
    <span>
      {chars.map((char, i) => (
        <span key={i} style={{ display: "inline-block" }}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}
