import { useState } from "react";
import promises from "../data/promises";
import "./Promises.css";
import emailjs from "@emailjs/browser";

function Promises({ onComplete }) {
  const [current, setCurrent] =
    useState(0);

  const [answers, setAnswers] =
    useState({
      love: "",
      place: "",
      promises: [],
    });

  const item = promises[current];

  const submitPromises = (
    finalAnswers
  ) => {
    const message = `
Promises Accepted ❤️

${finalAnswers.promises.join(
  "\n"
)}

--------------------------------

What she loves most:

${finalAnswers.love}

--------------------------------

Places she wants to visit:

${finalAnswers.place}
`;

    emailjs
      .send(
        "service_0a1ra5m",
        "template_t5b96w7",
        {
          from_name:
            "Charitha Promises ❤️",
          answer:
            "Promise Section ❤️",
          message: message,
        },
        "zJzPyEWaYn2zDPhX7"
      )
      .then(() => {
        alert(
          "Promises Sent To Balaji 💌"
        );

        if (onComplete) {
          onComplete();
        }
      })
      .catch((error) => {
        console.log(error);

        alert(
          "Email sending failed 😥"
        );
      });
  };

  const next = () => {
    let updatedAnswers = {
      ...answers,
    };

    // Save promise text
    if (
      item.type !== "input"
    ) {
      updatedAnswers = {
        ...updatedAnswers,
        promises: [
          ...updatedAnswers.promises,
          item.text,
        ],
      };

      setAnswers(
        updatedAnswers
      );
    }

    // Last page
    if (
      current ===
      promises.length - 1
    ) {
      submitPromises(
        updatedAnswers
      );
      return;
    }

    setCurrent(
      current + 1
    );
  };

  return (
    <div className="promise-container">
      <div className="promise-card">

        <div className="count">
          {current + 1}/
          {promises.length}
        </div>

        <h2>
          Little Promises ❤️
        </h2>

        {item.type !==
        "input" ? (
          <>
            <p>
              {item.text}
            </p>

            <button
              onClick={next}
            >
              I Promise ❤️
            </button>
          </>
        ) : (
          <>
            <p>
              {item.question}
            </p>

            <textarea
              placeholder="Write here maa ❤️"
              value={
                current === 6
                  ? answers.love
                  : answers.place
              }
              onChange={(e) => {
                if (
                  current ===
                  6
                ) {
                  setAnswers({
                    ...answers,
                    love:
                      e.target
                        .value,
                  });
                } else {
                  setAnswers({
                    ...answers,
                    place:
                      e.target
                        .value,
                  });
                }
              }}
            />

            <button
              onClick={() => {
                // Last input page
                if (
                  current ===
                  promises.length -
                    1
                ) {
                  submitPromises(
                    answers
                  );
                  return;
                }

                setCurrent(
                  current + 1
                );
              }}
            >
              Continue ❤️
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Promises;