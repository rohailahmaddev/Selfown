import { useState, useEffect } from "react";

const phrases = [
  "White-Label Development Partner",
  "React.js & Next.js Developer",
  "Node.js Backend Developer",
  "Web Application Developer",
];

export default function HeroText() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swap;
    const interval = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % phrases.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => {
      clearInterval(interval);
      clearTimeout(swap);
    };
  }, []);

  return (
    <span className="border-b-3 border-amber-600 pb-1 inline-block overflow-hidden" aria-live="polite">
      <span
        className="inline-block"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        {phrases[index]}
      </span>
    </span>
  );
}
