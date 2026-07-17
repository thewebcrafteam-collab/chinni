import { useEffect, useState } from "react";
import "./GiftBoxes.css";

function GiftBoxes({ onGift1 }) {
  const [showGifts, setShowGifts] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGifts(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="gift-container">

      {!showGifts ? (
        <div className="gift-intro">

          <h2>Maa ❤️</h2>

          <p>
            Gifts are usually wrapped in paper...
            <br /><br />

            But this time,
            I wrapped my love in memories.
            <br /><br />

            I prepared three little surprises
            only for my Srimathigaru ✨
          </p>

        </div>
      ) : (
        <div className="gift-boxes">

          <h2>Open Them One By One ❤️</h2>

          <div
            className="gift-card active"
            onClick={onGift1}
          >
            🎁
            <span>Mana Gnapakalu</span>
          </div>

          <div className="gift-card locked">
            🔒
            <span>Little Promises</span>
          </div>

          <div className="gift-card locked">
            🔒
            <span>From My Heart</span>
          </div>

        </div>
      )}

    </div>
  );
}

export default GiftBoxes;