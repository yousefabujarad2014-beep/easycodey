/* EasyCodey — inloggen en account maken op het keuzescherm.
   Gebruikt dezelfde lokale profielopslag en serverendpoints als de lessen-apps,
   zodat een account hier en in /python/, /scratch/ en /javascript/ hetzelfde is. */
import * as store from "../js/store.js";

const dialog = document.querySelector("#landing-account-dialog");
const openButton = document.querySelector("#landing-account-btn");
const openLabel = openButton?.querySelector("span");
const status = document.querySelector("#landing-account-status");
const footer = document.querySelector("#landing-account-footer");
const activeName = document.querySelector("#landing-account-name");
const forms = {
  login: document.querySelector("#landing-login-form"),
  register: document.querySelector("#landing-register-form"),
  verify: document.querySelector("#landing-verify-form")
};
const tabs = [...document.querySelectorAll(".account-tab")];
const errors = {
  login: document.querySelector('[data-error="login"]'),
  register: document.querySelector('[data-error="register"]'),
  verify: document.querySelector('[data-error="verify"]')
};

let accountsEnabled = false;

function setError(kind, message) {
  const node = errors[kind];
  if (!node) return;
  node.textContent = message || "";
  node.hidden = !message;
}

function clearErrors() {
  for (const kind of Object.keys(errors)) setError(kind, "");
}

function showTab(name) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  }
  forms.login.hidden = name !== "login";
  forms.register.hidden = name !== "register";
  forms.verify.hidden = true;
  clearErrors();
}

function refreshAccount() {
  const active = store.getActiveProfile();
  const loggedIn = Boolean(active);
  openButton?.classList.toggle("is-active", loggedIn);
  if (openLabel) openLabel.textContent = loggedIn ? active.name : "Inloggen / account";
  if (activeName) activeName.textContent = active?.name || "";
  if (footer) footer.hidden = !loggedIn;
  if (status) {
    status.hidden = !loggedIn;
    status.textContent = loggedIn
      ? `Ingelogd${active.online ? " met een online account" : " op dit apparaat"}. Kies hieronder je route.`
      : "";
  }
}

async function loadConfig() {
  try {
    const response = await fetch("site-config.json", { headers: { Accept: "application/json" } });
    if (!response.ok) return;
    const data = await response.json();
    accountsEnabled = Boolean(data.accountsEnabled);
  } catch {
    accountsEnabled = false;
  }
  const loginWrap = document.querySelector("#landing-login-online-wrap");
  const registerWrap = document.querySelector("#landing-register-online-wrap");
  if (loginWrap) loginWrap.hidden = !accountsEnabled;
  if (registerWrap) registerWrap.hidden = !accountsEnabled;
}

async function accountRequest(path, payload) {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload || {})
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return { ok: false, error: data.error || "De server is nu niet bereikbaar." };
    return { ok: true, ...data };
  } catch {
    return { ok: false, error: "De server is nu niet bereikbaar." };
  }
}

function mirrorOnlineUser(user) {
  return store.registerRemoteProfile({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    verified: user.verified
  });
}

function finish(result, kind) {
  if (!result.ok) {
    setError(kind, result.error);
    return;
  }
  clearErrors();
  refreshAccount();
}

async function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const name = form.elements.name.value;
  const password = form.elements.password.value;
  const online = Boolean(form.elements.online?.checked);
  if (button) button.disabled = true;
  try {
    if (online) {
      const result = await accountRequest("/api/accounts/login", { name, password });
      if (!result.ok) return setError("login", result.error);
      const mirror = mirrorOnlineUser(result.user);
      if (!mirror.ok) return setError("login", mirror.error);
      refreshAccount();
      return;
    }
    finish(store.loginProfileByName(name, password), "login");
  } finally {
    if (button) button.disabled = false;
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const name = form.elements.name.value;
  const password = form.elements.password.value;
  const email = form.elements.email.value;
  const phone = form.elements.phone.value;
  const copyGuest = Boolean(form.elements.copyGuest?.checked);
  const online = Boolean(form.elements.online?.checked);
  if (button) button.disabled = true;
  try {
    if (online) {
      const result = await accountRequest("/api/accounts/register", { name, password, email, phone });
      if (!result.ok) return setError("register", result.error);
      clearErrors();
      forms.register.hidden = true;
      forms.verify.hidden = false;
      forms.verify.elements.code.focus();
      return;
    }
    finish(store.registerProfile(name, password, { copyGuest, email, phone }), "register");
    form.reset();
    form.elements.copyGuest.checked = true;
  } finally {
    if (button) button.disabled = false;
  }
}

async function handleVerify(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const code = form.elements.code.value;
  if (button) button.disabled = true;
  try {
    const result = await accountRequest("/api/accounts/verify", { code });
    if (!result.ok) return setError("verify", result.error);
    const mirror = mirrorOnlineUser(result.user);
    if (!mirror.ok) return setError("verify", mirror.error);
    forms.verify.hidden = true;
    form.reset();
    refreshAccount();
  } finally {
    if (button) button.disabled = false;
  }
}

function logout() {
  const active = store.getActiveProfile();
  if (active?.online) fetch("/api/accounts/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
  store.logoutProfile();
  refreshAccount();
  showTab("login");
}

openButton?.addEventListener("click", () => {
  clearErrors();
  showTab("login");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  forms.login.elements.name.focus();
});

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog || event.target.closest('[data-action="close-account"]')) dialog.close();
});

for (const tab of tabs) tab.addEventListener("click", () => showTab(tab.dataset.tab));
forms.login?.addEventListener("submit", handleLogin);
forms.register?.addEventListener("submit", handleRegister);
forms.verify?.addEventListener("submit", handleVerify);
dialog?.querySelector('[data-action="logout"]')?.addEventListener("click", logout);

refreshAccount();
loadConfig();
