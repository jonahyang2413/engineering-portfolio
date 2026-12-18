(function () {
  var header = document.querySelector(".site-header");
  var menuToggle = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  var themeToggle = document.getElementById("theme-toggle");
  var year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  }

  function openMenu() {
    navLinks.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.textContent = "Close";
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      if (navLinks.classList.contains("is-open")) closeMenu();
      else openMenu();
    });

    document.addEventListener("click", function (event) {
      if (!navLinks.classList.contains("is-open")) return;
      if (navLinks.contains(event.target) || menuToggle.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      var href = link.getAttribute("href") || "";
      setCurrent(href.slice(1));
      closeMenu();
    });
  });

  var scrollSpySections = links.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(function (section) {
    return section;
  });

  var scrollSpyFrame = null;

  function updateCurrentFromScroll() {
    scrollSpyFrame = null;
    var headerHeight = header ? header.offsetHeight : 0;
    var marker = headerHeight + (window.innerHeight - headerHeight) * 0.35;
    var current = scrollSpySections[0];

    scrollSpySections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });

    if (current) setCurrent(current.id);
  }

  function queueScrollSpy() {
    if (scrollSpyFrame !== null) return;
    scrollSpyFrame = window.requestAnimationFrame(updateCurrentFromScroll);
  }

  window.addEventListener("scroll", queueScrollSpy, { passive: true });
  window.addEventListener("resize", queueScrollSpy);
  updateCurrentFromScroll();

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var light = theme === "light";
    if (themeToggle) {
      themeToggle.textContent = light ? "Dark" : "Light";
      themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#F2F2F2" : "#111111");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      /* The theme still applies for this visit. */
    }
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }
})();
