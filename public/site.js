/* ============================================================
   Basa Basi Trip — perilaku bersama semua halaman
   (navbar berubah saat scroll, buka/tutup sidebar mobile,
   lacak klik WhatsApp & Linktree ke GA4).
   Navbar & footer-nya sendiri dirender Next.js (components/Shell.tsx).
   ============================================================ */
(function () {
  function wire() {
    var navbar = document.getElementById("navbar");
    if (navbar) {
      window.addEventListener("scroll", function () {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
      });
    }
    var hamburger = document.getElementById("hamburger");
    var sidebar = document.getElementById("sidebar");
    var overlay = document.getElementById("sidebarOverlay");
    var closeBtn = document.getElementById("sidebarClose");
    if (!hamburger || !sidebar || !overlay) return;
    function open() { hamburger.setAttribute("aria-expanded", "true"); sidebar.classList.add("open"); overlay.classList.add("open"); hamburger.classList.add("is-active"); document.body.style.overflow = "hidden"; }
    function close() { hamburger.setAttribute("aria-expanded", "false"); sidebar.classList.remove("open"); overlay.classList.remove("open"); hamburger.classList.remove("is-active"); document.body.style.overflow = ""; }
    hamburger.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.querySelectorAll(".sidebar a").forEach(function (a) { a.addEventListener("click", close); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();

/* GA4: lacak klik WhatsApp & Linktree */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest('a[href*="wa.me"],a[href*="linktr.ee"]');
  if (!a || typeof gtag !== "function") return;
  gtag("event", "generate_lead", { method: a.href.indexOf("wa.me") > -1 ? "whatsapp" : "linktree", link_url: a.href, page_path: location.pathname });
});
