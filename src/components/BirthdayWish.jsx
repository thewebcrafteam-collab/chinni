import "./BirthdayWish.css";

function BirthdayWish({ onContinue }) {
  return (
    <div className="birthday-container">

      <div className="glow-circle"></div>

      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="floating-heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
        >
          ❤️
        </span>
      ))}

      <div className="birthday-card">

        <p className="small-text">
          Finally... ❤️
        </p>

        <h1>
          Happy 20th Birthday
        </h1>

        <h2>
          Charitha
        </h2>

        <p className="message">
          To my Maa,
          My Chinni,
          My Srimathigaru ❤️
          <br /><br />

          Today is not just another day...
          It is the birthday of the most precious
          person in my life.
        </p>

        <button
          onClick={onContinue}
        >
          Open My Gifts 🎁
        </button>

      </div>

    </div>
  );
}

export default BirthdayWish;