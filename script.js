
// ===== 1. Mobile navigation =====
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// ===== 2. Remember the visitor's theme =====
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");
  themeToggle.textContent = theme === "light" ? "☾" : "☀";
  themeToggle.setAttribute(
    "aria-label",
    theme === "light" ? "Switch to dark theme" : "Switch to light theme"
  );
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  // The site still works if browser storage is unavailable.
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light-theme")
    ? "dark"
    : "light";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    // Theme changes still work for the current page.
  }
});

// ===== 3. Animated professional roles =====
const roleText = document.getElementById("roleText");
const roles = ["Developer", "Problem Solver", "Lifelong Learner"];

let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = false;

function animateRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  roleText.textContent = currentRole.slice(0, characterIndex);

  let delay = deleting ? 55 : 100;

  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    delay = 1200;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  window.setTimeout(animateRole, delay);
}

window.setTimeout(animateRole, 1800);

// ===== 4. Project search and filters =====
const projectCards = [...document.querySelectorAll(".project-card")];
const projectSearch = document.getElementById("projectSearch");
const technologyFilter = document.getElementById("technologyFilter");
const emptyProjects = document.getElementById("emptyProjects");
const filterButtons = [...document.querySelectorAll(".filter-button")];

let activeCategory = "all";

function filterProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  const selectedTechnology = technologyFilter.value;
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const searchableText = [
      card.dataset.title,
      card.dataset.description,
      card.textContent,
      card.dataset.tech
    ].join(" ").toLowerCase();

    const technologies = (card.dataset.tech || "")
      .toLowerCase()
      .split(/\s+/);

    const matchesSearch = searchableText.includes(query);
    const matchesCategory =
      activeCategory === "all" ||
      card.dataset.category === activeCategory;
    const matchesTechnology =
      selectedTechnology === "all" ||
      technologies.includes(selectedTechnology);

    const visible =
      matchesSearch && matchesCategory && matchesTechnology;

    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  emptyProjects.hidden = visibleCount !== 0;
}

projectSearch.addEventListener("input", filterProjects);
technologyFilter.addEventListener("change", filterProjects);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    filterProjects();
  });

  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("active"))
  );
});

// ===== 5. Project detail popups =====
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");
const modalDone = document.getElementById("modalDone");

let previousFocus = null;

function openProject(card) {
  previousFocus = document.activeElement;

  modalTitle.textContent = card.dataset.title || "Project details";
  modalDescription.textContent =
    card.dataset.description || "More details coming soon.";

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (previousFocus) previousFocus.focus();
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openProject(card));

  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card);
    }
  });
});

modalClose.addEventListener("click", closeProject);
modalDone.addEventListener("click", closeProject);

projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProject();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal.classList.contains("open")) {
    closeProject();
  }
});

// ===== 6. Scroll progress and back-to-top =====
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollUI() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

  scrollProgress.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 350);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

updateScrollUI();

// ===== 7. Addis Ababa live clock =====
const localClock = document.getElementById("localClock");

function updateClock() {
  const now = new Date();

  localClock.textContent = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(now);
}

updateClock();
window.setInterval(updateClock, 1000);

// ===== 8. Current year =====
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// ===== 9. Contact form starter behavior =====
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  // Replace this address with your real email before publishing.
  const destination = "your.email@example.com";

  if (destination === "your.email@example.com") {
    formMessage.textContent =
      "The form is ready for setup. Replace the example email in script.js with your real email to prepare messages.";
    return;
  }

  formMessage.textContent = "Opening your email application...";
  window.location.href =
    `mailto:${destination}?subject=${subject}&body=${body}`;
});

// ===== 10. Active navigation link =====
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...navigation.querySelectorAll("a")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;

          if (active) {
            link.classList.add("active");
            link.setAttribute("aria-current", "location");
          } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// ===== 11. Animated statistics =====
const statNumbers = [...document.querySelectorAll("[data-count]")];

if ("IntersectionObserver" in window) {
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.count) || 0;
        const duration = 900;
        const start = performance.now();

        function countUp(now) {
          const progress = Math.min((now - start) / duration, 1);
          element.textContent = Math.round(target * progress);

          if (progress < 1) {
            window.requestAnimationFrame(countUp);
          }
        }

        window.requestAnimationFrame(countUp);
        statObserver.unobserve(element);
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((element) => statObserver.observe(element));
}
