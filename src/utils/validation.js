// Every rule returns a message string, or "" when the field is fine.
// Messages say what happened and how to fix it — no apologies, no vagueness.

export function validateName(value) {
  const name = value.trim();
  if (!name) return "Can't be blank";
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return "Letters only";
  if (name.length < 2) return "Enter the full name on the card";
  return "";
}

export function validateNumber(value) {
  const digits = value.replace(/\s/g, "");
  if (!digits) return "Can't be blank";
  if (/\D/.test(digits)) return "Wrong format, numbers only";
  if (digits.length !== 16) return "Enter all 16 digits";
  return "";
}

export function validateMonth(value) {
  if (!value) return "Can't be blank";
  if (!/^\d{2}$/.test(value)) return "Use 2 digits, like 03";
  const month = Number(value);
  if (month < 1 || month > 12) return "Enter a month from 01 to 12";
  return "";
}

export function validateYear(value) {
  if (!value) return "Can't be blank";
  if (!/^\d{2}$/.test(value)) return "Use 2 digits, like 28";
  const currentYear = new Date().getFullYear() % 100;
  if (Number(value) < currentYear) return "Card has expired";
  return "";
}

export function validateCvc(value) {
  if (!value) return "Can't be blank";
  if (!/^\d{3}$/.test(value)) return "Enter the 3 digits on the back";
  return "";
}

// Checks the expiry as a pair, so 01/26 in June 2026 is caught too.
function isExpired(month, year) {
  if (!/^\d{2}$/.test(month) || !/^\d{2}$/.test(year)) return false;
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  return (
    Number(year) < currentYear ||
    (Number(year) === currentYear && Number(month) < currentMonth)
  );
}

export function validateForm(values) {
  const errors = {
    name: validateName(values.name),
    number: validateNumber(values.number),
    month: validateMonth(values.month),
    year: validateYear(values.year),
    cvc: validateCvc(values.cvc),
  };

  if (!errors.month && !errors.year && isExpired(values.month, values.year)) {
    errors.month = "Card has expired";
  }

  const isValid = Object.values(errors).every((message) => message === "");
  return { errors, isValid };
}
