import { useEffect, useState } from "react";

import Intro from "./components/Intro";
import PasswordPage from "./components/PasswordPage";
import BirthdayWish from "./components/BirthdayWish";
import GiftBoxes from "./components/GiftBoxes";
import Diary from "./pages/Diary";
import Promises from "./pages/Promises";
import Cake from "./pages/Cake";
import Ring from "./pages/Ring";
import Proposal from "./pages/Proposal";
import Ending from "./pages/Ending";

function App() {
  const [step, setStep] = useState(() => {
    return localStorage.getItem("birthdayStep") || "intro";
  });

  // Save current page
  useEffect(() => {
    localStorage.setItem("birthdayStep", step);
  }, [step]);

  return (
    <>
      {step === "intro" && (
        <Intro
          onContinue={() =>
            setStep("password")
          }
        />
      )}

      {step === "password" && (
        <PasswordPage
          onUnlock={() =>
            setStep("birthday")
          }
        />
      )}

      {step === "birthday" && (
        <BirthdayWish
          onContinue={() =>
            setStep("gifts")
          }
        />
      )}

      {step === "gifts" && (
  <GiftBoxes
    onGift1={() =>
      setStep("diary")
    }
  />
)}

{step === "diary" && (
  <Diary
    onComplete={() =>
      setStep("promises")
    }
  />
)}

{step === "promises" && (
  <Promises
    onComplete={() =>
      setStep("cake")
    }
  />
)}
{step === "cake" && (
  <Cake
    onComplete={() =>
      setStep("ring")
    }
  />
)}
{step === "ring" && (
  <Ring
    onComplete={() =>
      setStep("proposal")
    }
  />
)}
{step === "proposal" && (
  <Proposal
    onFinish={() =>
      setStep("ending")
    }
  />
)}
{step === "ending" && (
  <Ending />
)}
    </>
  );
}

export default App;