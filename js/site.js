(function () {
  "use strict";
  var header = document.querySelector(".site-header"),
    footer = document.querySelector(".site-footer"),
    script = document.currentScript,
    logoPath = script
      ? new URL("../assets/logo.png", script.src).href
      : "assets/logo.png";
  if (header) {
    header.innerHTML = [
      '<nav class="site-nav" aria-label="Primary navigation">',
      '<a class="brand" href="/" aria-label="Gamepad Tester home">',
      '<img class="brand-logo" src="' +
        logoPath +
        '" alt="gamepad tester"><span>GAMEPAD TESTER</span></a>',
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-menu">',
      '<span class="sr-only">Open menu</span><span class="hamburger" aria-hidden="true"></span></button>',
      '<div class="nav-links" id="primary-menu">',
      '<a href="/">Home</a>',
      '<a href="/#tester">Universal tester</a>',
      '<a href="/blog">Blog</a>',
      '<details class="nav-group"><summary>More testers</summary><div class="nav-flyout">',
      '<a href="/stick-drift-deadzone-tester">Stick drift &amp; deadzone</a>',
      '<a href="/vibration-rumble-tester">Vibration / rumble</a>',
      '<a href="/polling-rate-latency-tester">Polling &amp; latency</a>',
      '<a href="/axis-calibration-tester">Axis calibration</a>',
      "</div></details>",
      '<a class="nav-cta" href="/contact">Contact</a></div></nav>',
    ].join("");
    var toggle = header.querySelector(".nav-toggle"),
      menu = header.querySelector(".nav-links");
    var closeMenu = function () {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      menu.querySelectorAll(".nav-group").forEach(function (group) {
        group.open = false;
      });
    };
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }
  if (footer)
    footer.innerHTML = [
      '<div class="wrap"><div class="footer-grid">',
      '<section><a class="footer-brand" href="/"><img src="' +
        logoPath +
        '" alt="gamepad tester">',
      "GAMEPAD TESTER</a><p>Clear, browser based controller diagnostics with no account required.</p>",
      '<div class="social-links footer-socials" aria-label="Social media links">',

//      '<a href="https://www.youtube.com" aria-label="YouTube" rel="noopener noreferrer" target="_blank">▶</a>',
  //    '<a href="https://x.com" aria-label="X" rel="noopener noreferrer" target="_blank">𝕏</a>',
    //  '<a href="https://www.facebook.com" aria-label="Facebook" rel="noopener noreferrer" target="_blank">f</a>',

      '<a href="mailto:hello@gamepad-testers.com" aria-label="Email">✉</a></div></section>',
      '<section><p class="footer-title">Explore</p>',
      '<a href="/#tester">Tester</a>',
      '<a href="/#how-it-works">How it works</a>',
      '<a href="/#faq">FAQ</a></section>',
      '<section><p class="footer-title">Support</p>',
      '<a href="/contact">Contact us</a>',
      '<a href="/about">About us</a>',
      '<a href="/privacy-policy">Privacy policy</a></section>',
      '<section><p class="footer-title">Guides</p>',
      '<a href="/blog">Blog</a>',
      '<a href="/browser-gamepad-tester">Browser Gamepad API</a>',
      '<a href="/gamepad-troubleshooting">Troubleshooting</a>',
      '<a href="/gamepad-platforms">Platforms</a></section></div>',
      '<div class="footer-bottom"><span>© 2026 Gamepad Tester. Your controller input stays on your device.</span>',
      '<a href="/contact">Get in touch</a></div></div>',
    ].join("");
})();
