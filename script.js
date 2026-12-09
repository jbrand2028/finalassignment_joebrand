// ---------- 1. Theme toggle (Morning / Evening), saved between pages ----------
const toggleBtn = document.querySelector("#theme-toggle");

function setTheme(evening) {
  document.body.classList.toggle("evening", evening);
  toggleBtn.textContent = evening ? "Switch to Morning ☀️" : "Switch to Evening 🌙";
  try { localStorage.setItem("theme", evening ? "evening" : "morning"); } catch (e) {}
}

if (toggleBtn) {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "evening") setTheme(true);
  toggleBtn.addEventListener("click", function () {
    setTheme(!document.body.classList.contains("evening"));
  });
}

// ---------- 2. Hamburger menu for small screens ----------
const menuBtn = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕ Close" : "☰ Menu";
  });
}

// ---------- 3. Contact form validation (only runs on contact.html) ----------
const form = document.querySelector("#contact-form");

if (form) {
  const fields = [
    { id: "name", check: v => v.trim().length >= 2, msg: "Please enter your name (at least 2 characters)." },
    { id: "email", check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "Please enter a valid email, like name@example.com." },
    { id: "message", check: v => v.trim().length >= 10, msg: "Please write a message (at least 10 characters)." }
  ];
  const status = document.querySelector("#form-status");

  function validate(field) {
    const input = document.querySelector("#" + field.id);
    const error = document.querySelector("#" + field.id + "-error");
    const ok = field.check(input.value);
    error.textContent = ok ? "" : field.msg;
    input.classList.toggle("invalid", !ok);
    input.setAttribute("aria-invalid", !ok);
    return ok;
  }

  fields.forEach(f => document.querySelector("#" + f.id).addEventListener("blur", () => validate(f)));

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const allGood = fields.map(validate).every(Boolean);
    if (allGood) {
      status.textContent = "Thanks! Your message looks good (demo form: nothing was actually sent).";
      form.reset();
    } else {
      status.textContent = "Please fix the errors above and try again.";
    }
  });
}
