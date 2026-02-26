(function () {
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const year = document.getElementById("year");
  const form = document.getElementById("contactForm");

  year.textContent = String(new Date().getFullYear());

  // Mobile nav
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("isOpen");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Close nav after click (mobile)
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    nav.classList.remove("isOpen");
    navToggle.setAttribute("aria-expanded", "false");
  });

  // Smooth scroll for in-page anchors
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const el = document.querySelector(id);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // No-backend form: opens mailto with prefilled content
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const details = document.getElementById("details").value.trim();

    const subject = encodeURIComponent("Zapytanie o catering – wycena");
    const body = encodeURIComponent(
      `Imię / firma: ${name}\n` +
      `E-mail: ${email}\n\n` +
      `Szczegóły:\n${details}\n\n` +
      `— wysłane ze strony Fresh Food Catering`
    );

    // Zmień na swój docelowy mail
    const to = "kontakt@freshfoodcatering.pl";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
})();