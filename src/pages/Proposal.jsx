import { useEffect, useState } from "react";
import "./Proposal.css";
import emailjs from "@emailjs/browser";

const letter = `
Maaaaaaaaaaaaaaa Happy Birthday srimathigaru 😘 naa muddula pellam ki appude 20yrs vachayi 😍 Maaa nv naa pranam 😘 nv appudu ila navvutu happy ga undali maa. Nenu neeku aa lotu lekunda chala happy ga chusukunta maa🥰 nijam cheppali ante nenu chala lucky maa naa anukunna Valle nannu vaddu anukunna time lo naa pakkana nilabadi nannu support chesav and chestunnav 😘 neetho chala matladali ani undi and ninnu vadili nenu assalu undalenu maa. Naku ippatiki unnadi ante nv okkadanive ! Anduke appudaina kopam lo kani and irritation lo kani ado matladesta nv amaina feel ayyunte iam really very sorry maa 🥹 Neeku promise chestunna maa ika nunchi ala cheyyanu maa..maa nenu okati decide ayya ika nunchi nv ala chepte alane cheyyali and nee maata matrame vinali ani maa 🥰 And once again Happy Birthday Naa muddula pellam 😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘😘
`;

function Proposal({ onFinish }) {
  const [displayText, setDisplayText] =
    useState("");

  const [showReply, setShowReply] =
    useState(false);

  const [reply, setReply] =
    useState("");

  const [accepted, setAccepted] =
    useState(false);

  const [blast, setBlast] =
    useState(false);

  useEffect(() => {
    const audio =
      new Audio(
        "/music/love-letter.mp3"
      );

    audio.loop = true;
    audio.volume = 0.4;

    audio.play().catch(() => {});

    let index = 0;

    const interval =
      setInterval(() => {
        setDisplayText(
          letter.slice(0, index)
        );

        index++;

        if (
          index >
          letter.length
        ) {
          clearInterval(
            interval
          );

          setTimeout(() => {
            setShowReply(
              true
            );
          }, 1500);
        }
      }, 40);

    return () => {
      clearInterval(
        interval
      );
      audio.pause();
    };
  }, []);

  const handleYes = () => {
    setBlast(true);

    setTimeout(() => {
      setBlast(false);
      setAccepted(true);
    }, 1800);
  };

const submitReply = () => {
  if (!reply.trim()) {
    alert(
      "Write something maa ❤️"
    );
    return;
  }

  emailjs
    .send(
      "service_0a1ra5m",
      "template_t5b96w7",
      {
        from_name: "Charitha ❤️",
        answer: accepted
          ? "YES ❤️"
          : "No Answer",
        message: reply,
      },
      "zJzPyEWaYn2zDPhX7"
    )
    .then(() => {
      alert(
        "Message Sent To Mental 💌"
      );

      setReply("");

      // Go to final page
      if (onFinish) {
        onFinish();
      }
    })
    .catch((error) => {
      console.log(error);

      alert(
        "Failed to send 😥"
      );
    });
};

  return (
    <div className="proposal-page">

      {/* Background Hearts */}

      {[...Array(25)].map(
        (_, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              left:
                Math.random() *
                  100 +
                "%",
              animationDelay:
                Math.random() *
                  10 +
                "s"
            }}
          >
            ❤️
          </span>
        )
      )}

      {/* Blast */}

      {blast && (
        <div className="love-blast">

          {[...Array(35)].map(
            (_, i) => (
              <span
                key={i}
                style={{
                  "--x":
                    `${
                      Math.random() *
                        700 -
                      350
                    }px`,
                  "--y":
                    `${
                      Math.random() *
                        700 -
                      350
                    }px`
                }}
              >
                ❤️
              </span>
            )
          )}

        </div>
      )}

      <div className="letter-card">

        <h1>
          To My Maa ❤️
        </h1>

        <div className="letter-text">
          {displayText}
        </div>

        {showReply && (
          <div className="reply-section">

            {!accepted && (
              <>
                <h2>
                  Will you continue
                  this story forever?
                  ❤️
                </h2>

                <div className="buttons">

                  <button
                    onClick={
                      handleYes
                    }
                  >
                    YES ❤️
                  </button>

                  <button
                    onClick={
                      handleYes
                    }
                  >
                    ALWAYS YES 💕
                  </button>

                </div>
              </>
            )}

            {accepted && (
              <>
                <h2 className="accepted-text">
                  Awww 🥺❤️

                  <br />

                  Thank you for
                  saying YES Maa 💕
                </h2>

                <textarea
                  placeholder="Write something for your Balaji ❤️"
                  value={reply}
                  onChange={(
                    e
                  ) =>
                    setReply(
                      e.target
                        .value
                    )
                  }
                />

                <button
                  className="send-btn"
                  onClick={
                    submitReply
                  }
                >
                  Send To Mental 💌
                </button>
              </>
            )}

          </div>
        )}

      </div>

    </div>
  );
}

export default Proposal;