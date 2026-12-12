(function () {
  "use strict";
  const key = "crewdocs_analytics_choice_v1";
  let choice = null,
    loaded = false;
  try {
    choice = localStorage.getItem(key);
  } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    if (choice === "yes") window.dataLayer.push(arguments);
  };
  function start() {
    if (loaded) return;
    loaded = true;
    window.gtag("js", new Date());
    window.gtag("config", "G-4GWEBTKYRP", {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=G-4GWEBTKYRP";
    document.head.appendChild(tag);
  }
  if (choice === "yes") start();
  function setChoice(value) {
    const wasLoaded = loaded;
    choice = value;
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
    window["ga-disable-G-4GWEBTKYRP"] = value !== "yes";
    if (value === "yes") start();
    document.getElementById("crew-consent")?.remove();
    if (value === "no" && wasLoaded) location.reload();
  }
  function open() {
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", open, { once: true });
      return;
    }
    if (document.getElementById("crew-consent")) return;
    const box = document.createElement("section");
    box.id = "crew-consent";
    box.setAttribute("aria-label", "Настройки аналитики");
    box.innerHTML =
      '<p>Google Analytics помогает оценить работу сайта. Заявки доступны и без аналитики. <a href="./privacy.html">Подробнее</a></p><div><button type="button" data-choice="no">Отклонить</button><button type="button" data-choice="yes">Разрешить аналитику</button></div>';
    box
      .querySelectorAll("button")
      .forEach((b) => b.addEventListener("click", () => setChoice(b.dataset.choice)));
    document.body.appendChild(box);
  }
  window.crewConsentOpen = open;
  if (choice !== "yes" && choice !== "no")
    document.addEventListener("DOMContentLoaded", open, { once: true });
})();
