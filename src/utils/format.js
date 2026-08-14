// Keeps what the user types tidy without fighting them while they type.

// "4539abc1488 0343 6467" -> "4539 1488 0343 6467"
export function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

// Month, year and CVC are digits only, capped at a fixed length.
export function formatDigits(value, maxLength) {
  return value.replace(/\D/g, "").slice(0, maxLength);
}

// Names allow letters, spaces, hyphens and apostrophes (O'Neil, Jean-Luc).
export function formatName(value) {
  return value.replace(/[^a-zA-Z\s'-]/g, "").slice(0, 30);
}
