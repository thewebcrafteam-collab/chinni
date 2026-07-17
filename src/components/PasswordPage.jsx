import { useState } from "react";
import "./PasswordPage.css";

function PasswordPage({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const [showHearts, setShowHearts] = useState(false);

  const validPasswords = ["maa", "mental", "love"];

  const handleUnlock = () => {
    const enteredPassword = password.trim().toLowerCase();

    // Correct Password
    if (validPasswords.includes(enteredPassword)) {
      setMessage(
        "Aha Maa... naa gurinchi antha telusu kada ❤️"
      );

      setTimeout(() => {
        onUnlock();
      }, 3000);

      return;
    }

    // Wrong Attempt 1
    if (attempts === 0) {
      setAttempts(1);

      setMessage(
        "Sorry Maa... no clues 😌"
      );

      return;
    }

    // Wrong Attempt 2
    setMessage(
      "Undu Maa...\nIdi radu kani...\nNene break chesta ❤️"
    );

    setShowHearts(true);

    setTimeout(() => {
      onUnlock();
    }, 6000);
  };

  return (
    <div className="password-container">

      {showHearts &&
        [...Array(30)].map((_, i) => (
          <span
            key={i}
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            ❤️
          </span>
        ))}

      <div className="password-card">

        <h1>
          Enter Our Secret Word ❤️
        </h1>

        <p className="subtitle">
          Only my Maa can unlock this 💌
        </p>

        <input
          type="password"
          placeholder="Type here..."
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleUnlock}>
          Unlock ✨
        </button>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

      </div>
    </div>
  );
}

export default PasswordPage;