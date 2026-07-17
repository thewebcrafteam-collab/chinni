import { useState, useEffect } from "react";
import "./Ending.css";
const photos = [
  "/final/1.jpeg",
  "/final/2.jpeg",
  "/final/3.jpeg",
  "/final/5.jpeg",
  "/final/7.jpeg",
];

function Ending() {
    const [photoIndex,
setPhotoIndex] =
useState(0);
  const [showRing, setShowRing] =
    useState(false);
    useEffect(() => {

  const interval =
    setInterval(() => {

      setPhotoIndex(
        prev =>
          (prev + 1)
          % photos.length
      );

    }, 3000);

  return () =>
    clearInterval(interval);

}, []);

  return (
    <div className="ending-page">

      {[...Array(30)].map(
        (_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left:
                Math.random() *
                  100 +
                "%",
              animationDelay:
                Math.random() *
                  6 +
                "s"
            }}
          >
            ✨
          </span>
        )
      )}

      <h1>
        Happy Birthday Maa ❤️
      </h1>

      <p>
        Thank you for coming
        into my life.
      </p>

      <p>
        This website may end...

        <br />

        But our story never will.
      </p>

      {!showRing && (
        <button
          onClick={() =>
            setShowRing(true)
          }
        >
          One Last Surprise 🎁
        </button>
      )}

      {showRing && (
        <div className="ring-section">
            

          <div className="ring">
            💍
          </div>

          <h2>
            Will you stay with
            me forever Maa? ❤️
          </h2>

          <h3>
            Forever &
            Ever ♾️
          </h3>
          <img
  src={
    photos[photoIndex]
  }
  className="final-photo"
/>

<h2 className="forever-text">

This is not the end...

<br/>

This is only the beginning
of our forever story ❤️

</h2>

        </div>
      )}

    </div>
  );
}

export default Ending;