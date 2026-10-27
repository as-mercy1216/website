
/* ===== 1. Mobile Navigation ===== */
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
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
}

/* ===== 2. Remember Visitor Theme ===== */
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");

  if (themeToggle) {
    themeToggle.textContent = theme === "light" ? "☾" : "☀";
    themeToggle.setAttribute(
      "aria-label",
      theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
  }
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  // The site still works if storage is unavailable.
}

applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-theme")
      ? "dark"
      : "light";

    applyTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      // Theme changes still work for this page.
    }
  });
}

/* ===== 3. Animated Professional Roles ===== */
const roleText = document.getElementById("roleText");
const roles = ["Developer", "Problem Solver", "Lifelong Learner"];

if (roleText) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = false;

  function animateRole() {
    const currentRole = roles[roleIndex];

    characterIndex += deleting ? -1 : 1;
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
}

/* ===== 4. Project Data ===== */

const projects = [
   {
    title: "Felege Yordanos Sunday School Website",
    category: "website",
    description: "A website for a Sunday school.",
    details: "A website presenting the Sunday school's information, classes, events, and activities.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: "📚",
    url: "https://felegeyodanossenbet.netlify.app/"
  },
  {
    title: "My Portfolio Website",
    category: "website",
    description: "A personal website showcasing my skills and projects.",
    details: "A responsive portfolio website presenting my technical skills, education, certifications, and projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: "💻",
    url: "#home"
  },
  
  {
    title: "Secha Car Management System",
    category: "code",
    description: "A car management system project.",
    details: "A software project for managing car-related information and operations. Visit the GitHub repository to explore the source code.",
    technologies: ["Add your project technologies here"],
    icon: "🚗",
    url: "https://github.com/as-mercy1216/SECHAGARAGE"
  },
  
{
  title: "Hotel Management System",
  category: "database",
  description: "A hotel management system with UML-based system design.",
  details: "A hotel management project covering reservation use cases, including making, modifying, and cancelling reservations. Explore the repository for the project files and UML diagrams.",
  technologies: ["UML", "Visual Paradigm", "Database Design"],
  icon: "🏨",
  url: "https://github.com/as-mercy1216/Hotel-management-system"
}


 
];


/* ===== 5. Render and Filter Projects ===== */
const projectGrid = document.getElementById("projectGrid");
const projectSearch = document.getElementById("projectSearch");
const categoryFilters = document.getElementById("categoryFilters");
const emptyProjects = document.getElementById("emptyProjects");

const projectModal = document.getElementById("projectModal");
const closeProjectModal = document.getElementById("closeProjectModal");

let selectedCategory = "all";


function renderProjects() {
  if (!projectGrid) return;

  const searchTerm = projectSearch
    ? projectSearch.value.toLowerCase().trim()
    : "";

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "all" ||
      project.category === selectedCategory;

    const searchableText = [
      project.title,
      project.description,
      project.details,
      ...(project.technologies || [])
    ].join(" ").toLowerCase();

    return matchesCategory && searchableText.includes(searchTerm);
  });

  projectGrid.replaceChildren();

  filteredProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${project.title} details`);

    const visual = document.createElement("div");
    visual.className = "project-visual";
    visual.textContent = project.icon || "✦";

    const content = document.createElement("div");
    content.className = "project-card-content";

    const tag = document.createElement("p");
    tag.className = "project-tag";
    tag.textContent = {
      website: "WEB DEVELOPMENT",
      database: "DATABASE PROJECT",
      code: "JAVA / C++ PROGRAM"
    }[project.category] || "PROJECT";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const techTags = document.createElement("div");
    techTags.className = "project-tech-tags";

    (project.technologies || []).forEach((technology) => {
      const techTag = document.createElement("span");
      techTag.textContent = technology;
      techTags.appendChild(techTag);
    });

    const openLabel = document.createElement("span");
    openLabel.className = "project-open";
    openLabel.textContent = "View details ↗";

    content.append(tag, title, description, techTags, openLabel);
    card.append(visual, content);

    card.addEventListener("click", () => openProjectDetails(project));
    card.addEventListener("click", () => {
  if (project.url.startsWith("#")) {
    document.querySelector(project.url)?.scrollIntoView({
      behavior: "smooth"
    });
  } else {
    window.open(project.url, "_blank", "noopener,noreferrer");
  }
});
    card.addEventListener("click", () => {
  alert("Project card clicked!");
});

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectDetails(project);
      }
    });

    projectGrid.appendChild(card);
  });

  if (emptyProjects) {
    emptyProjects.hidden = filteredProjects.length > 0;
  }
}


/* ===== 6. Load Frontend Projects ===== */
function loadProjects() {
  renderProjects();
}

/* ===== 7. Project Details Popup ===== */
function openProjectDetails(project) {
  if (!projectModal) return;
console.log("Opening project details:", project.title);
console.log("Modal found:", !!projectModal);
  const category = document.getElementById("modalProjectCategory");
  const title = document.getElementById("modalProjectTitle");
  const description = document.getElementById("modalProjectDescription");
  const techContainer = document.getElementById("modalProjectTech");
  const linksContainer = document.getElementById("modalProjectLinks");

  if (category) category.textContent = project.category.toUpperCase();
  if (title) title.textContent = project.title;

  if (description) {
    description.textContent = project.details || project.description;
  }

  if (techContainer) {
    techContainer.replaceChildren();

    (project.technologies || []).forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      techContainer.appendChild(tag);
    });
  }

  if (linksContainer) {
    linksContainer.replaceChildren();

    (project.links || []).forEach((link) => {
      if (!link.url) return;

      try {
        const url = new URL(link.url);

        if (!["https:", "http:"].includes(url.protocol)) return;

        const anchor = document.createElement("a");
        anchor.href = url.href;
        anchor.textContent = link.label || "View Project";
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";

        linksContainer.appendChild(anchor);
      } catch (error) {
        // Ignore invalid links.
      }
    });
  }

  projectModal.hidden = false;
  console.log("Modal hidden after opening:", projectModal.hidden);

  if (closeProjectModal) closeProjectModal.focus();
}

function hideProjectDetails() {
  if (projectModal) projectModal.hidden = true;
}

/* ===== 8. Project Search and Category Filters ===== */
if (projectSearch) {
  projectSearch.addEventListener("input", renderProjects);
}

if (categoryFilters) {
  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-button");
    if (!button) return;

    selectedCategory = button.dataset.category || "all";

    categoryFilters.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderProjects();
  });
}

/* ===== 9. Close Project Popup ===== */
if (closeProjectModal) {
  closeProjectModal.addEventListener("click", hideProjectDetails);
}

if (projectModal) {
  projectModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      hideProjectDetails();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !projectModal.hidden) {
      hideProjectDetails();
    }
  });
}

/* ===== 10. Scroll Progress and Back to Top ===== */
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollUI() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${progress}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("visible", window.scrollY > 350);
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

updateScrollUI();

/* ===== 11. Addis Ababa Live Clock ===== */
const localClock = document.getElementById("localClock");

function updateClock() {
  if (!localClock) return;

  localClock.textContent = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date());
}

if (localClock) {
  updateClock();
  window.setInterval(updateClock, 1000);
}

/* ===== 12. Current Year ===== */
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* ===== 13. Contact Form ===== */
// ===== Contact Form =====
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formMessage.textContent = "Message sent successfully!";
        contactForm.reset();
      } else {
        formMessage.textContent =
          "Could not send your message. Please try again.";
      }
    } catch (error) {
      formMessage.textContent =
        "Connection error. Please try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Prepare Message";
    }
  });
}

/* ===== 14. Active Navigation Link ===== */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = navigation
  ? [...navigation.querySelectorAll("a")]
  : [];

if ("IntersectionObserver" in window && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const active =
            link.getAttribute("href") === `#${entry.target.id}`;

          link.classList.toggle("active", active);

          if (active) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

/* ===== 15. Animated Statistics ===== */
const statNumbers = [...document.querySelectorAll("[data-count]")];

if ("IntersectionObserver" in window && statNumbers.length) {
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
          element.textContent = String(Math.round(target * progress));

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

/* ===== 16. Animated Skill Bars ===== */
function setupSkillBars() {
  const skillFills = document.querySelectorAll(".skill-fill");
  const skillsSection = document.querySelector("#skills");

  if (!skillsSection) return;

  const animateSkills = () => {
    skillFills.forEach((bar) => {
      bar.style.width = bar.dataset.width || "0%";
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkills();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(skillsSection);
  } else {
    animateSkills();
  }
}

/* ===== 17. Initialize Website ===== */
function initializePortfolio() {
  loadProjects();
  setupSkillBars();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
  initializePortfolio();
}
const modalDone = document.getElementById("modalDone");

if (modalDone) {
  modalDone.addEventListener("click", hideProjectDetails);
}

function toggleCertificateDescription(button) {
  const description = button.previousElementSibling;
  const expanded = description.classList.toggle("expanded");

  button.textContent = expanded ? "View Less" : "View More";
  button.setAttribute("aria-expanded", String(expanded));
}
