import { useState } from "react";
import "./Ring.css";

function Ring({ onComplete }) {
  const [opened, setOpened] =
    useState(false);

  return (
    <div className="ring-page">

      {/* Stars */}

      <div className="stars">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            style={{
              left:
                Math.random() * 100 +
                "%",
              top:
                Math.random() * 100 +
                "%",
              animationDelay:
                Math.random() * 5 +
                "s",
            }}
          >
            ✨
          </span>
        ))}
      </div>

      {!opened ? (
        <div
          className="ring-box"
          onClick={() =>
            setOpened(true)
          }
        >
          📦

          <p>
            Tap to open Maa ❤️
          </p>
        </div>
      ) : (
        <div className="opened-ring">

          <div className="ring">
            💍
          </div>

          <h1>
            One Final Surprise
          </h1>

          <p>
            There is something
            hidden inside my heart
            for you Maa ❤️
          </p>

          <button
            onClick={onComplete}
          >
            Open My Letter 💌
          </button>

        </div>
      )}
    </div>
  );
}

export default Ring;