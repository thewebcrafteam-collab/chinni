import { useEffect, useState } from "react";
import "./Intro.css";

const messages = [
  "18 July 2006...",
  "On this day,\nsomeone special was born...",
  "Someone who would become\nmy happiness...",
  "My Maa...\nMy Chinni...\nMy Srimathigaru...",
  "Happy 20th Birthday Maaaa ❤️"
];

function Intro({ onContinue }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= messages.length - 1) return;

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 3500);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="intro-container">
        <div className="particles">
  {[...Array(25)].map((_, i) => (
    <span key={i}></span>
  ))}
</div>
      <div className="stars"></div>

      <div className="intro-text">
        {messages[index]}
      </div>

      {index === messages.length - 1 && (
        <button
  className="continue-btn"
  onClick={onContinue}
>
  Continue ✨
</button>
      )}
    </div>
  );
}

export default Intro;