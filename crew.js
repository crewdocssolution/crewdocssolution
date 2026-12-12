document.addEventListener("click", function (event) {
  const link = event.target.closest("a[href]");
  if (!link || typeof gtag !== "function") return;
  const url = link.href;
  if (/^https:\/\/t\.me\//i.test(url)) {
    gtag("event", "contact_click", { contact_channel: "telegram", page_path: location.pathname });
    gtag("event", "telegram_click", { contact_channel: "telegram", page_path: location.pathname });
  }
  if (/^https:\/\/wa\.me\//i.test(url))
    gtag("event", "contact_click", { contact_channel: "whatsapp", page_path: location.pathname });
  if (/^tel:/i.test(link.getAttribute("href")))
    gtag("event", "contact_click", { contact_channel: "phone", page_path: location.pathname });
});

const menu = document.querySelector(".menu");
const header = document.querySelector("header");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
  const service = e.target.closest("[data-service]");
  if (service) document.querySelector("#service").value = service.dataset.service;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggleMenu(false);
});
document.querySelector("#settings").onclick = () => window.crewConsentOpen();
const dock = document.querySelector(".dock");
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) entry.target.classList.toggle("in-view", entry.isIntersecting);
  dock.hidden = !!document.querySelector(".in-view");
});
document
  .querySelectorAll("#hero,.service,#request,#contact,footer,.legal")
  .forEach((el) => observer.observe(el));

const form = document.querySelector("#lead");
if (form) {
  const send = form.querySelector("#send");
  const statusText = form.querySelector("#result");
  const nameField = form.elements.namedItem("name");
  const phone = form.elements.namedItem("phone");
  send.disabled = false;
  for (const field of [nameField, phone]) field.oninput = () => field.setCustomValidity("");
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    if (!nameField.value.trim()) nameField.setCustomValidity("Укажите имя");
    if (phone.value.replace(/\D/g, "").length < 6) phone.setCustomValidity("Проверьте номер телефона");
    if (!form.reportValidity()) return;
    send.disabled = true;
    send.textContent = "Отправка…";
    statusText.textContent = "";
    const service = form.elements.namedItem("service")?.value || "Паспорт моряка Бермуды";
    try {
      const response = await fetch("https://ibnainoudyjugfilznuc.supabase.co/functions/v1/crewdocs-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout?.(25000),
        body: JSON.stringify({
          name: nameField.value.trim(),
          phone: phone.value.trim(),
          service,
          source: (new URLSearchParams(location.search).get("utm_source") || "").slice(0, 80),
          referrer: document.referrer.slice(0, 250),
          page: form.querySelector("select") ? "index.html" : "bermuda-seaman-book.html",
          website: form.elements.namedItem("website").value,
        }),
      });
      if (!response.ok || !(await response.json()).ok) throw Error();
      statusText.textContent = "Заявка отправлена! Мы свяжемся с вами.";
      form.reset();
      window.gtag?.("event", "generate_lead", { service, method: "website_form" });
    } catch {
      statusText.textContent =
        "Не удалось подтвердить отправку. Напишите нам в Telegram или позвоните по телефону.";
    } finally {
      send.disabled = false;
      send.textContent = "Отправить заявку";
    }
  };
}
