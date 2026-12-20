/* ==========================================================================
   Monique McCullough — Shared Navigation, Theme Toggle & Helpers
   ========================================================================== */
(function () {
  const THEME_KEY = "mm_portfolio_theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML = theme === "dark" ? "☀ Light" : "☾ Dark";
    }
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme } }));
  }

  // Initialize theme immediately to prevent flash
  document.documentElement.setAttribute("data-theme", getPreferredTheme());

  window.getChartTheme = function () {
    const styles = getComputedStyle(document.documentElement);
    return {
      text: styles.getPropertyValue("--text").trim() || "#f1f5f9",
      muted: styles.getPropertyValue("--chart-tick").trim() || "#94a3b8",
      grid: styles.getPropertyValue("--chart-grid").trim() || "rgba(148,163,184,0.14)",
      accent: styles.getPropertyValue("--accent").trim() || "#38bdf8",
      accent2: styles.getPropertyValue("--accent-2").trim() || "#818cf8",
      emerald: styles.getPropertyValue("--emerald").trim() || "#34d399",
      amber: styles.getPropertyValue("--amber").trim() || "#fbbf24",
      rose: styles.getPropertyValue("--rose").trim() || "#fb7185",
      violet: styles.getPropertyValue("--violet").trim() || "#c084fc",
      surface: styles.getPropertyValue("--surface").trim() || "#151e30"
    };
  };

  window.showToast = function (msg) {
    let toast = document.getElementById("portfolioToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "portfolioToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  window.copyText = function (text, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        window.showToast((label || "Text") + " copied to clipboard");
      }).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      window.showToast((label || "Text") + " copied to clipboard");
    } catch (_) {
      window.showToast("Select and copy manually");
    }
    document.body.removeChild(ta);
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Wire theme toggle button
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      applyTheme(getPreferredTheme());
      themeBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // Wire mobile nav menu
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Highlight active nav link
    const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll("#navLinks a").forEach(function (link) {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === currentFile) {
        link.classList.add("active");
      }
    });

    // Update year in footer if present
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
