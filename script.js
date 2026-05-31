/* ===== ヘッダースクロール ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('pageTop').classList.toggle('visible', window.scrollY > 400);
});

/* ===== ハンバーガーメニュー ===== */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', nav.classList.contains('open'));
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

/* ===== ページトップ ===== */
document.getElementById('pageTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== フェードインアニメーション ===== */
const fadeEls = document.querySelectorAll(
  '.section-header, .about-grid, .service-card, .fee-section, .profile-grid, .flow-step, .flow-cta, .contact-wrap'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ===== フォームバリデーション ===== */
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

function showError(id, msg) {
  const el = document.getElementById(id + '-error');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  document.getElementById(id)?.classList.add('error');
}

function clearError(id) {
  const el = document.getElementById(id + '-error');
  if (!el) return;
  el.textContent = '';
  el.classList.remove('visible');
  document.getElementById(id)?.classList.remove('error');
}

function validateForm() {
  let valid = true;

  ['name', 'email', 'subject', 'message'].forEach(f => clearError(f));
  document.getElementById('privacy-error').textContent = '';
  document.getElementById('privacy-error').classList.remove('visible');

  const name = document.getElementById('name').value.trim();
  if (!name) { showError('name', 'お名前を入力してください。'); valid = false; }

  const email = document.getElementById('email').value.trim();
  if (!email) {
    showError('email', 'メールアドレスを入力してください。'); valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', '正しいメールアドレスを入力してください。'); valid = false;
  }

  const subject = document.getElementById('subject').value;
  if (!subject) { showError('subject', 'ご相談内容を選択してください。'); valid = false; }

  const message = document.getElementById('message').value.trim();
  if (!message) { showError('message', 'メッセージを入力してください。'); valid = false; }

  const privacy = document.getElementById('privacy').checked;
  if (!privacy) {
    const el = document.getElementById('privacy-error');
    el.textContent = 'プライバシーポリシーへの同意が必要です。';
    el.classList.add('visible');
    valid = false;
  }

  return valid;
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const btn = form.querySelector('.btn-submit');
    btn.textContent = '送信中...';
    btn.disabled = true;

    // 実際の送信処理はここに実装（FormspreeやmailtoなどのAPIを接続）
    setTimeout(() => {
      form.style.display = 'none';
      successMsg.classList.add('visible');
    }, 1200);
  });

  // リアルタイムバリデーション
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearError(id));
  });
}

/* ===== スムーススクロール（オフセット補正） ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
