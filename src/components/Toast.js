import React, { useEffect } from "react";
import "./Toast.css";

function Toast({ message, onClose, duration = 3500 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__check" aria-hidden="true">
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path
            d="M1 5.5L5 9.5L13 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <p className="toast__text">{message}</p>
      <button className="toast__close" type="button" onClick={onClose} aria-label="Dismiss">
        &times;
      </button>
    </div>
  );
}

export default Toast;
