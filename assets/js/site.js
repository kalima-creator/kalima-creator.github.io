/* ==========================================================
   Shared header + footer.
   Each page has <div id="site-header"></div> and
   <div id="site-footer"></div>; this script fills them in, so the
   menu and footer live in ONE place. To add a menu item, add a
   line to NAV below.
   ========================================================== */

const NAV = [
  { label: "Home",     href: "index.html" },
  { label: "Projects", href: "projects/index.html" },
  { label: "Notes",    href: "notes/index.html" },
  { label: "About",    href: "about.html" },
];

(function () {
  // Works out how deep the current page is (e.g. "../" for /projects/)
  // so links work both on GitHub Pages and when opened from your disk.
  const root = document.currentScript.getAttribute("data-root") || "";
  const clean = p => p.replace(/\/$/, "/index.html");
  const here = clean(location.pathname);

  const links = NAV.map(item => {
    const full = root + item.href;
    const target = clean(new URL(full, location.href).pathname);
    const current = here === target ? ' aria-current="page"' : "";
    return `<li><a href="${full}"${current}>${item.label}</a></li>`;
  }).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="container">
          <a class="site-logo" href="${root}index.html">
            <img src="${root}assets/img/logo-wordmark.jpg" alt="Kalima Consulting — home">
          </a>
          <nav class="site-nav" aria-label="Main"><ul>${links}</ul></nav>
        </div>
      </header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-brand">
            <img src="${root}assets/img/favicon.png" alt="">
            <span>© ${new Date().getFullYear()} Kalima Consulting</span>
          </div>
          <span>Built with Claude · <a href="${root}about.html">About this site</a></span>
        </div>
      </footer>`;
  }
})();
