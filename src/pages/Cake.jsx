import { useEffect, useState } from "react";
import "./Cake.css";

function Cake({ onComplete }) {
  const [candlesOff, setCandlesOff] =
    useState(false);

  const [cakeCut, setCakeCut] =
    useState(false);

  const [audio] = useState(
    () =>
      new Audio(
        "/music/happy-birthday.mp3"
      )
  );

  useEffect(() => {
    audio.loop = true;
    audio.volume = 0.5;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [audio]);

  const handleCandles = () => {
    setCandlesOff(true);

    audio.play().catch((err) => {
      console.log(
        "Music Error:",
        err
      );
    });
  };

  const cutCake = () => {
    if (cakeCut) return;

    setCakeCut(true);

    setTimeout(() => {
      onComplete();
    }, 4000);
  };

  return (
    <div className="cake-page">

      {cakeCut && (
        <div className="confetti">
          🎉 🎊 ❤️ 🎂 ✨
        </div>
      )}

      <h1>
        Happy Birthday Maa ❤️
      </h1>

      {!candlesOff ? (
        <>
          <p>
            Tap the candles to
            blow them 🕯️
          </p>

          <div
            className="candles"
            onClick={
              handleCandles
            }
          >
            🕯️🕯️🕯️
          </div>
        </>
      ) : !cakeCut ? (
        <>
          <p>
            Swipe the knife and
            cut the cake 🎂
          </p>

          <div className="cake">
            🎂
          </div>

          <div
            className="knife"
            onTouchMove={
              cutCake
            }
            onMouseMove={(
              e
            ) => {
              if (
                e.buttons === 1
              ) {
                cutCake();
              }
            }}
          >
            🔪
          </div>
        </>
      ) : (
        <>
          <div className="cake">
            🍰
          </div>

          <h2>
            Yayyyyy Maa ❤️
          </h2>

          <p>
            Happy Birthday
            Srimathigaru ❤️
          </p>
        </>
      )}

    </div>
  );
}

export default Cake;