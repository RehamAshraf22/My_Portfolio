// ========== Dark / Light Mode with localStorage ==========
const root = document.documentElement;
const toggleBtn = document.getElementById('theme-toggle');

// apply saved theme on load
const saved = localStorage.getItem('theme');
if (saved === 'dark') root.classList.add('dark');

// set icon
function setIcon(){
  if (!toggleBtn) return;
  const isDark = root.classList.contains('dark');
  toggleBtn.textContent = isDark ? '☀️' : '🌙';
}
setIcon();

toggleBtn?.addEventListener('click', () => {
  root.classList.toggle('dark');
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  setIcon();
});

// ========== Reveal on scroll ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ========== Smooth anchor scroll offset for sticky header ==========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 64; // header height
    window.scrollTo({ top, behavior: 'smooth' });
    history.pushState(null, '', id);
  });
});

// ========== Active section highlight (optional if you later add mobile menu) ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = Array.from(document.querySelectorAll('.navbar nav a'));
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 70;
  sections.forEach(sec => {
    const start = sec.offsetTop, end = start + sec.offsetHeight;
    const id = '#' + sec.id;
    if (pos >= start && pos < end) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
});

