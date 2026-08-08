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

// ---- Instagram最新投稿の表示 ----
// gotoji-compass-notifierリポジトリのGitHub Actionsが毎朝更新するフィードを読み込む
const IG_FEED_BASE =
  'https://raw.githubusercontent.com/infolocaleducation/gotoji-compass-notifier/main/output/ig_feed/';

fetch(IG_FEED_BASE + 'feed.json')
  .then((res) => {
    if (!res.ok) throw new Error('feed not available');
    return res.json();
  })
  .then((data) => {
    const posts = (data.posts || []).slice(0, 3);
    if (posts.length === 0) return;
    const grid = document.getElementById('ig-feed');
    posts.forEach((post) => {
      const a = document.createElement('a');
      a.className = 'ig-post';
      a.href = post.permalink;
      a.target = '_blank';
      a.rel = 'noopener';

      const img = document.createElement('img');
      img.src = IG_FEED_BASE + post.image;
      img.alt = 'Instagramの投稿';
      img.loading = 'lazy';

      const caption = document.createElement('p');
      caption.className = 'ig-caption';
      caption.textContent = post.caption || 'Instagramで見る';

      const date = document.createElement('time');
      date.className = 'ig-date';
      if (post.timestamp) {
        const d = new Date(post.timestamp);
        date.textContent = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
      }

      a.append(img, caption, date);
      grid.appendChild(a);
    });
    grid.hidden = false;
  })
  .catch(() => {
    /* フィードが取得できないときは何も表示しない(フォローボタンは残る) */
  });
