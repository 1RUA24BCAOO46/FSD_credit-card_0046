import React from "react";
import "./CreditCard.css";

const PLACEHOLDER = {
  number: "0000 0000 0000 0000",
  name: "Jane Appleseed",
  month: "00",
  year: "00",
  cvc: "000",
};

// The number keeps its trailing zeros while the user types: typing "4539"
// shows "4539 0000 0000 0000" rather than jumping around.
function padNumber(value) {
  const digits = value.replace(/\s/g, "");
  const padded = (digits + "0".repeat(16)).slice(0, 16);
  return padded.replace(/(.{4})/g, "$1 ").trim();
}

function CreditCard({ card }) {
  return (
    <div className="cards">
      <div className="card card--front">
        <div className="card__logo" aria-hidden="true">
          <span className="card__logo-dot" />
          <span className="card__logo-ring" />
        </div>

        <p className="card__number">{padNumber(card.number)}</p>

        <div className="card__meta">
          <p className="card__name">{card.name.trim() || PLACEHOLDER.name}</p>
          <p className="card__expiry">
            {card.month || PLACEHOLDER.month}/{card.year || PLACEHOLDER.year}
          </p>
        </div>
      </div>

      <div className="card card--back">
        <div className="card__stripe" />
        <div className="card__cvc-strip">
          <span className="card__cvc">{card.cvc || PLACEHOLDER.cvc}</span>
        </div>
      </div>
    </div>
  );
}

export default CreditCard;
