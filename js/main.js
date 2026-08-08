// GOTOJI Compass 公式サイト JavaScript
// (スマホメニューの開閉と、スクロール時のふわっと表示だけのシンプルな構成です)

// ---- スマホ用メニューの開閉 ----
const navToggle = document.getElementById('nav-toggle');
const globalNav = document.getElementById('global-nav');

navToggle.addEventListener('click', () => {
  const isOpen = globalNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
});

// メニュー内のリンクを押したら閉じる
globalNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    globalNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- スクロールでふわっと表示 ----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// ---- コピーライトの年を自動更新 ----
document.getElementById('year').textContent = new Date().getFullYear();
