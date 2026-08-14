import React, { useState } from "react";
import { formatCardNumber, formatDigits, formatName } from "../utils/format";
import { validateForm } from "../utils/validation";
import "./CardForm.css";

const EMPTY_ERRORS = { name: "", number: "", month: "", year: "", cvc: "" };

function CardForm({ card, onChange, onConfirm }) {
  const [errors, setErrors] = useState(EMPTY_ERRORS);

  const handleChange = (field, formatter) => (event) => {
    const value = formatter(event.target.value);
    onChange({ ...card, [field]: value });

    // Once a field has been flagged, clear its message as soon as it's fixed.
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { errors: nextErrors, isValid } = validateForm(card);
    setErrors(nextErrors);

    if (isValid) {
      onConfirm();
      setErrors(EMPTY_ERRORS);
    }
  };

  const fieldClass = (field) => (errors[field] ? "field field--error" : "field");

  return (
    <form className="card-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="label" htmlFor="name">
          Cardholder name
        </label>
        <input
          id="name"
          className={fieldClass("name")}
          type="text"
          placeholder="e.g. Jane Appleseed"
          value={card.name}
          onChange={handleChange("name", formatName)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p className="error" id="name-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-row">
        <label className="label" htmlFor="number">
          Card number
        </label>
        <input
          id="number"
          className={fieldClass("number")}
          type="text"
          inputMode="numeric"
          placeholder="e.g. 1234 5678 9123 0000"
          value={card.number}
          onChange={handleChange("number", formatCardNumber)}
          aria-invalid={Boolean(errors.number)}
          aria-describedby={errors.number ? "number-error" : undefined}
        />
        {errors.number && (
          <p className="error" id="number-error">
            {errors.number}
          </p>
        )}
      </div>

      <div className="form-row form-row--split">
        <fieldset className="expiry">
          <legend className="label">Exp. date (mm/yy)</legend>
          <div className="expiry__inputs">
            <input
              id="month"
              className={fieldClass("month")}
              type="text"
              inputMode="numeric"
              placeholder="MM"
              aria-label="Expiry month"
              value={card.month}
              onChange={handleChange("month", (v) => formatDigits(v, 2))}
              aria-invalid={Boolean(errors.month)}
            />
            <input
              id="year"
              className={fieldClass("year")}
              type="text"
              inputMode="numeric"
              placeholder="YY"
              aria-label="Expiry year"
              value={card.year}
              onChange={handleChange("year", (v) => formatDigits(v, 2))}
              aria-invalid={Boolean(errors.year)}
            />
          </div>
          {(errors.month || errors.year) && (
            <p className="error">{errors.month || errors.year}</p>
          )}
        </fieldset>

        <div className="cvc">
          <label className="label" htmlFor="cvc">
            CVC
          </label>
          <input
            id="cvc"
            className={fieldClass("cvc")}
            type="text"
            inputMode="numeric"
            placeholder="e.g. 123"
            value={card.cvc}
            onChange={handleChange("cvc", (v) => formatDigits(v, 3))}
            aria-invalid={Boolean(errors.cvc)}
            aria-describedby={errors.cvc ? "cvc-error" : undefined}
          />
          {errors.cvc && (
            <p className="error" id="cvc-error">
              {errors.cvc}
            </p>
          )}
        </div>
      </div>

      <button className="confirm" type="submit">
        Confirm
      </button>
    </form>
  );
}

export default CardForm;
