/* ==========================================================================
   MANALAGI DATA — CORE SHARED BEHAVIORS
   Menangani: Injeksi konfigurasi brand, penanda menu aktif multi-halaman,
   drawer navigasi mobile, dan animasi scroll-reveal dari bawah (IntersectionObserver).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.MANALAGI_CONFIG || {};

  // 1. Injeksi Nama Brand & Kontak dari Single Source of Truth
  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = cfg.brandName || 'Manalagi Data';
  });

  document.querySelectorAll('[data-brand-email]').forEach((el) => {
    el.textContent = cfg.email || 'halo@manalagidata.id';
    if (el.tagName === 'A') el.href = `mailto:${cfg.email}`;
  });

  document.querySelectorAll('[data-brand-wa]').forEach((el) => {
    el.textContent = cfg.whatsappDisplay || '+62 812-3456-7890';
    if (el.tagName === 'A') {
      const msg = encodeURIComponent(`Halo ${cfg.brandName}, saya ingin konsultasi terkait data & AI untuk usaha saya.`);
      el.href = `https://wa.me/${cfg.whatsappNumber}?text=${msg}`;
    }
  });

  // 2. Penanda Menu Aktif Otomatis Berdasarkan Atribut data-page pada <body>
  const currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    document.querySelectorAll('[data-nav-target]').forEach((link) => {
      if (link.getAttribute('data-nav-target') === currentPage) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // 3. Toggle Menu Mobile Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileBtn.textContent = isOpen ? '✕' : '☰';
    });
  }

  // 4. Animasi Muncul Perlahan dari Bawah Saat Scroll (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target); // Jalankan sekali agar ringan & tidak berulang
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback untuk browser lama
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
