function applyTheme(theme) {
  const btn = document.getElementById('themeToggle');
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
}

applyTheme(localStorage.getItem('ttc_theme'));
const themeBtn = document.getElementById('themeToggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
      || (!document.documentElement.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const next = isDark ? 'light' : 'dark';
    localStorage.setItem('ttc_theme', next);
    applyTheme(next);
  });
}

let currentLang = localStorage.getItem('ttc_lang') || 'ru';

function translateTooltip(text) {
  const t = translations[currentLang];
  if (!t || !t.tooltipDict) return text;
  let out = text;
  t.tooltipDict.forEach(([from, to]) => { out = out.split(from).join(to); });
  return out;
}

function applyTranslations() {
  const t = translations[currentLang];
  const title3 = document.getElementById('title3');
  const title2 = document.getElementById('title2');
  const title1 = document.getElementById('title1');
  if (title3) title3.textContent = t.title3;
  if (title2) title2.textContent = t.title2;
  if (title1) title1.textContent = t.title1;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = t[el.dataset.i18n];
    if (text) el.textContent = text;
  });
  // Схемы 2 и 3 блока: русская или узбекская версия
  const v = currentLang === 'ru' ? 'ru' : 'uz';
  document.querySelectorAll('[data-src-' + v + ']').forEach(el => {
    el.setAttribute('src', el.getAttribute('data-src-' + v));
  });
  document.querySelectorAll('[data-href-' + v + ']').forEach(el => {
    el.setAttribute('href', el.getAttribute('data-href-' + v));
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('ttc_lang', lang);
  document.querySelectorAll('.ds-lang-btn[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyTranslations();
}

setLang(currentLang);

const tooltip = document.getElementById("tooltip");
const areas = document.querySelectorAll("area");

areas.forEach((area) => {
  area.addEventListener("mouseenter", () => {
    tooltip.style.display = "block";
    tooltip.innerText = translateTooltip(area.dataset.tooltip);
  });
  area.addEventListener("mousemove", (e) => {
    tooltip.style.left = e.pageX + 12 + "px";
    tooltip.style.top = e.pageY + 12 + "px";
  });
  area.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
  });
});
