/* Gedeelde registratieregels voor de browser en de server.
   Deze module is zuiver: geen localStorage, geen DOM, geen netwerk. */

export function normalizeName(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ").slice(0, 40);
}

export function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase().slice(0, 160);
}

export function normalizePhone(value) {
  return String(value ?? "").trim().slice(0, 40);
}

export function phoneKey(value) {
  return normalizePhone(value).replace(/\D/g, "");
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidPhone(value) {
  const digits = phoneKey(value);
  return digits.length >= 7 && digits.length <= 15 && !/[a-zA-Z]/.test(normalizePhone(value));
}

export function validatePassword(value) {
  const password = String(value ?? "");
  if (password.length < 8) {
    return { ok: false, error: "Kies een wachtwoord van minstens 8 tekens." };
  }
  if (password.length > 64) {
    return { ok: false, error: "Kies een wachtwoord van maximaal 64 tekens." };
  }
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    return { ok: false, error: "Gebruik ook letters en cijfers in je wachtwoord." };
  }
  return { ok: true, error: "" };
}

export function validateContact(email, phone) {
  const cleanEmail = normalizeEmail(email);
  const cleanPhone = normalizePhone(phone);
  if (!cleanEmail && !cleanPhone) {
    return {
      ok: false,
      error: "Vul een e-mailadres of telefoonnummer in.",
      field: "email",
      email: cleanEmail,
      phone: cleanPhone
    };
  }
  if (cleanEmail && !isValidEmail(cleanEmail)) {
    return {
      ok: false,
      error: "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.be.",
      field: "email",
      email: cleanEmail,
      phone: cleanPhone
    };
  }
  if (cleanPhone && !isValidPhone(cleanPhone)) {
    return {
      ok: false,
      error: "Vul een geldig telefoonnummer in, bijvoorbeeld +32 466 47 66 52.",
      field: "phone",
      email: cleanEmail,
      phone: cleanPhone
    };
  }
  return { ok: true, error: "", field: "", email: cleanEmail, phone: cleanPhone };
}

export function validateRegistration({ name, password, email, phone }) {
  const cleanName = normalizeName(name);
  if (cleanName.length < 2) {
    return { ok: false, error: "Kies een naam van minstens 2 tekens.", field: "name" };
  }
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.ok) {
    return { ok: false, error: passwordCheck.error, field: "password" };
  }
  const contact = validateContact(email, phone);
  if (!contact.ok) return contact;
  return {
    ok: true,
    error: "",
    field: "",
    name: cleanName,
    email: contact.email,
    phone: contact.phone
  };
}

export function contactLabel(email, phone) {
  return [normalizeEmail(email), normalizePhone(phone)].filter(Boolean).join(" · ");
}
