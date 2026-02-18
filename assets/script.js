function $(selector) {
  return document.querySelector(selector);
}

const form = $("#suggestion-form");
const statusEl = $("#suggestion-status");
const footerDateEl = $("#footer-date");
const tabs = document.querySelectorAll(".nav-tab");
const panels = document.querySelectorAll(".tab-panel");


if (footerDateEl) {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  footerDateEl.textContent = formatter.format(now);
}

if (form && statusEl) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const message = (formData.get("message") || "").toString().trim();

    if (!message) {
      setStatus(
        "Please share at least one sentence so I know what to add to the list.",
        "error"
      );
      const messageField = /** @type {HTMLTextAreaElement | null} */ (
        document.getElementById("message")
      );
      messageField?.focus();
      return;
    }

    setStatus("Got it! I’ll add this to the ideas list.", "success");
    form.reset();
  });
}

if (tabs.length && panels.length) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      if (!target) return;

      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });

      panels.forEach((panel) => {
        const panelKey = panel.getAttribute("data-tab-panel");
        const isActive = panelKey === target;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });
    });
  });
}

/**
 * @param {string} text
 * @param {"success" | "error"} type
 */
function setStatus(text, type) {
  if (!statusEl) return;

  statusEl.textContent = text;
  statusEl.classList.remove("status-message--success", "status-message--error");

  if (type === "success") {
    statusEl.classList.add("status-message--success");
  } else if (type === "error") {
    statusEl.classList.add("status-message--error");
  }
}

