import React, { useCallback, useState } from "react";
import CreditCard from "./components/CreditCard";
import CardForm from "./components/CardForm";
import Toast from "./components/Toast";
import "./App.css";

const BLANK_CARD = { name: "", number: "", month: "", year: "", cvc: "" };

function App() {
  // `card` is what the user is typing — the preview mirrors it live.
  const [card, setCard] = useState(BLANK_CARD);
  // `confirmedCard` is the snapshot taken when Confirm succeeds.
  const [confirmedCard, setConfirmedCard] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const handleConfirm = () => {
    setConfirmedCard(card);
    setShowToast(true);
  };

  const closeToast = useCallback(() => setShowToast(false), []);

  return (
    <main className="app">
      <section className="app__cards">
        <CreditCard card={card} />
      </section>

      <section className="app__form">
        <CardForm card={card} onChange={setCard} onConfirm={handleConfirm} />

        {confirmedCard && (
          <p className="app__confirmed">
            Card confirmed for {confirmedCard.name.trim()} &middot; ending{" "}
            {confirmedCard.number.slice(-4)}
          </p>
        )}
      </section>

      {showToast && <Toast message="Card added" onClose={closeToast} />}
    </main>
  );
}

export default App;
