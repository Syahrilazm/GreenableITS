/* =========================================================
   GreenableITS Main JavaScript
   File: js/main.js
   ========================================================= */

const { topics, articles, technologies } = window.ECO_DATA;
const { safeText } = window.ECO_UTILS;

const body = document.body;
const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");
const darkToggle = document.getElementById("darkToggle");
const cursorGlow = document.getElementById("cursorGlow");
const topicGrid = document.getElementById("topicGrid");
const articleGrid = document.getElementById("articleGrid");
const techGrid = document.getElementById("techGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");
const articleModal = document.getElementById("articleModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const greenCalculator = document.getElementById("greenCalculator");
const calcResult = document.getElementById("calcResult");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

/* Mobile navigation */
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("show"));
});

/* Dark mode */
const savedDarkMode = localStorage.getItem("greenableits-dark-mode");
if (savedDarkMode === "true") {
  body.classList.add("dark");
  darkToggle.textContent = "☀️";
}

darkToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  darkToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("greenableits-dark-mode", isDark);
});

/* Color themes */
const savedTheme = localStorage.getItem("greenableits-theme") || "green";
applyTheme(savedTheme);

document.querySelectorAll(".theme-dot").forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.theme;
    applyTheme(theme);
    localStorage.setItem("greenableits-theme", theme);
  });
});

function applyTheme(theme) {
  body.classList.remove("theme-green", "theme-ocean", "theme-sunset");
  body.classList.add(`theme-${theme}`);

  document.querySelectorAll(".theme-dot").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.theme === theme);
  });
}

/* Cursor glow */
window.addEventListener("pointermove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

/* Render topic cards */
function renderTopics() {
  topicGrid.innerHTML = topics
    .map((topic, index) => `
      <article class="topic-card reveal" style="--card-color: ${topic.color}; transition-delay: ${index * 60}ms;">
        <div class="topic-icon">${topic.icon}</div>
        <h3>${safeText(topic.title)}</h3>
        <p>${safeText(topic.description)}</p>
      </article>
    `)
    .join("");
}

/* Render article filters */
function renderCategoryOptions() {
  const categories = [...new Set(articles.map((article) => article.category))];

  categoryFilter.innerHTML = `
    <option value="all">Semua Kategori</option>
    ${categories.map((category) => `<option value="${safeText(category)}">${safeText(category)}</option>`).join("")}
  `;
}

/* Render article cards */
function renderArticles(list = articles) {
  articleGrid.innerHTML = list
    .map((article) => `
      <article class="article-card reveal">
        <span class="article-badge">${safeText(article.category)}</span>
        <h3>${safeText(article.title)}</h3>
        <p>${safeText(article.excerpt)}</p>
        <div class="article-meta">
          <span>${safeText(article.date)}</span>
          <span>${safeText(article.readTime)}</span>
        </div>
        <button class="read-button" type="button" data-id="${article.id}">Baca Ringkasan</button>
      </article>
    `)
    .join("");

  emptyState.style.display = list.length ? "none" : "block";
  attachArticleButtons();
  observeReveals();
}

function attachArticleButtons() {
  document.querySelectorAll(".read-button").forEach((button) => {
    button.addEventListener("click", () => {
      const article = articles.find((item) => item.id === Number(button.dataset.id));
      openArticleModal(article);
    });
  });
}

function openArticleModal(article) {
  if (!article) return;

  modalContent.innerHTML = `
    <div class="modal-body">
      <span class="article-badge">${safeText(article.category)}</span>
      <h2>${safeText(article.title)}</h2>
      <p><strong>${safeText(article.date)}</strong> · ${safeText(article.readTime)}</p>
      <p>${safeText(article.content)}</p>
      <ul>
        ${article.points.map((point) => `<li>${safeText(point)}</li>`).join("")}
      </ul>
    </div>
  `;

  articleModal.showModal();
}

modalClose.addEventListener("click", () => articleModal.close());

articleModal.addEventListener("click", (event) => {
  if (event.target === articleModal) articleModal.close();
});

/* Article search and filter */
function filterArticles() {
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = articles.filter((article) => {
    const matchesKeyword =
      article.title.toLowerCase().includes(keyword) ||
      article.excerpt.toLowerCase().includes(keyword) ||
      article.category.toLowerCase().includes(keyword);

    const matchesCategory = category === "all" || article.category === category;

    return matchesKeyword && matchesCategory;
  });

  renderArticles(filtered);
}

searchInput.addEventListener("input", filterArticles);
categoryFilter.addEventListener("change", filterArticles);

/* Render technologies */
function renderTechnologies() {
  techGrid.innerHTML = technologies
    .map((tech, index) => `
      <article class="tech-card reveal" style="transition-delay: ${index * 40}ms;">
        <div class="tech-icon">${tech.icon}</div>
        <h3>${safeText(tech.title)}</h3>
        <p>${safeText(tech.description)}</p>
      </article>
    `)
    .join("");
}

/* Timeline */
document.querySelectorAll(".timeline-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".timeline-item").forEach((innerItem) => {
      innerItem.classList.remove("is-active");
    });
    item.classList.add("is-active");
  });
});

/* Calculator */
greenCalculator.addEventListener("submit", (event) => {
  event.preventDefault();

  const plastic = Number(document.getElementById("plasticInput").value || 0);
  const compost = Number(document.getElementById("compostInput").value || 0);
  const energy = Number(document.getElementById("energyInput").value || 0);

  const avoidedPlasticYear = plastic * 52;
  const compostYear = compost * 52;
  const energyYear = energy * 365;

  calcResult.innerHTML = `
    <strong>Estimasi dampak per tahun:</strong><br>
    🌊 Menghindari sekitar <b>${avoidedPlasticYear}</b> botol plastik sekali pakai.<br>
    🌱 Mengolah sekitar <b>${compostYear.toFixed(1)} kg</b> sampah organik menjadi kompos.<br>
    ⚡ Menghemat sekitar <b>${energyYear.toFixed(1)} kWh</b> listrik.
  `;
});

/* Contact form */
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("nameInput").value.trim() || "Sobat Lingkungan";
  alert(`Terima kasih, ${name}! Pesan kamu berhasil dikirim secara simulasi.`);
  contactForm.reset();
});

/* Back to top */
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 520);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Reveal on scroll */
function observeReveals() {
  const revealElements = document.querySelectorAll(".reveal:not(.is-observed)");

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => {
    element.classList.add("is-observed");
    observer.observe(element);
  });
}

/* Counter animation */
function animateCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.counter);
        const duration = 1200;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const current = Math.floor(progress * target);
          element.textContent = target === 100 ? `${current}%` : `${current}+`;

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            element.textContent = target === 100 ? "100%" : `${target}+`;
          }
        }

        requestAnimationFrame(update);
        activeObserver.unobserve(element);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* Duplicate marquee content for seamless loop */
const marqueeTrack = document.querySelector(".marquee-track");
marqueeTrack.innerHTML += marqueeTrack.innerHTML;

/* Init */
renderTopics();
renderCategoryOptions();
renderArticles();
renderTechnologies();
observeReveals();
animateCounters();
