/* Projets et certificats : modifiez ces deux tableaux pour mettre le site à jour.
   Les PDF pointent vers les noms exacts du dossier Certificats/. */

const projects = [
  {
    title: "NOURIA, PWA islamique",
    category: "web",
    categoryLabel: "Web & Apps",
    description: "Application installable pour lire et écouter le Coran hors ligne, consulter les horaires de prière et apprendre.",
    stack: ["PWA", "Service Workers", "APIs REST (Al Quran Cloud, Aladhan)", "Développement assisté par IA"],
    github: "https://github.com/Ramuo224/nouria",
    demo: "https://ramuo224.github.io/nouria/"
  },
  {
    title: "Présence Professeur",
    category: "web",
    categoryLabel: "Web & Apps",
    description: "Gestion des présences avec QR code renouvelé toutes les 20 secondes, liaison d'appareil unique et contrôle Wi-Fi.",
    stack: ["Python", "Flask", "PostgreSQL", "HMAC", "Render"],
    github: "https://github.com/Ramuo224/Presence-Professeurs",
    demo: "https://presence-professeurs.onrender.com"
  },
  {
    title: "NutriSénégal",
    category: "data",
    categoryLabel: "IA & Data",
    award: "3e prix · Hackathon DIT",
    description: "Dépistage terrain selon le protocole OMS, prévention par SMS bilingue français/wolof et cartographie prédictive des risques nutritionnels.",
    stack: ["Python", "FastAPI", "SQLite", "Folium", "SMS français/wolof", "Render"],
    github: "https://github.com/Ramuo224/Nutrisenegal_vf",
    demo: "https://nutrisenegal-vf-1.onrender.com"
  },
  {
    title: "Prédiction et dépistage du diabète",
    category: "data",
    categoryLabel: "IA & Data",
    award: "3e place · Bootcamp",
    description: "Évaluation du risque de diabète à partir de paramètres cliniques, développée avec le GalsenAI Ambassador Program.",
    stack: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    github: "https://github.com/Ramuo224/Prediction_Diabete",
    demo: "https://predictiondiabete-fvnva6wsjtpydcgc7ujeww.streamlit.app/"
  },
  {
    title: "Architecture Cloud AWS, JobTrack Sénégal",
    category: "cloud",
    categoryLabel: "Cloud & BI",
    description: "Infrastructure cloud sécurisée (Security by Design) et architecture analytique Big Data pour une plateforme nationale d'emploi.",
    stack: ["IAM", "VPC", "EC2", "S3", "RDS MySQL", "DynamoDB", "ElastiCache", "Glue", "Athena", "QuickSight"],
    github: "https://github.com/Ramuo224/Architecture-Cloud-AWS-JobTrack"
  },
  {
    title: "Analyse commerciale et commandes annulées",
    category: "cloud",
    categoryLabel: "Cloud & BI",
    description: "Tableau de bord pilotant 2,40 M€ de chiffre d'affaires et analysant le taux d'annulation par produit et région.",
    stack: ["Power BI", "DAX", "Power Query"],
    github: "https://github.com/Ramuo224/Analyse-Ventes-PowerBI"
  },
  {
    title: "Data analysis et visualisation en Python",
    category: "data",
    categoryLabel: "IA & Data",
    description: "Notebooks exécutés : calcul matriciel, analyse exploratoire du Titanic et interprétation commerciale des ventes.",
    stack: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    github: "https://github.com/Ramuo224/Data-Analysis-Python"
  },
  {
    title: "Outils Excel RH et finance",
    category: "cloud",
    categoryLabel: "Cloud & BI",
    description: "Gestion des ressources humaines, avec générateur d'attestations, et suivi budgétaire annuel.",
    stack: ["Excel avancé", "TCD", "Formules dynamiques", "Automatisation"],
    github: "https://github.com/Ramuo224/Applications-Excel-RH-Finance"
  },
  {
    title: "Gestion de catalogue de livres",
    category: "cloud",
    categoryLabel: "Cloud & BI",
    description: "Application relationnelle avec macro d'authentification et formulaires CRUD, soutenance de Licence 1 Big Data au DIT.",
    stack: ["Access", "SQL", "MERISE", "PowerAMC"],
    github: "https://github.com/Ramuo224/Systeme-Gestion-Catalogue-Livres"
  }
];

const certificates = [
  {
    title: "DATA SCIENCE avec Python en 2026 : le cours ULTIME",
    org: "Udemy",
    date: "5 mars 2026",
    detail: "52,5 h · Sébastien Daviot",
    categories: ["data"],
    file: "Certificats/certtification python pour la data science udemy.pdf",
    verify: "https://ude.my/UC-83687c7c-df4d-4bbd-bbf8-68307296ee9a",
    verifyLabel: "Vérifier sur Udemy"
  },
  {
    title: "Python for Data Science, AI & Development",
    org: "IBM · Coursera",
    date: "2 janvier 2026",
    categories: ["data", "prog"],
    file: "Certificats/Python for Data Science, AI & Development (coursera IBM).pdf",
    verify: "https://coursera.org/verify/X7Q0II21ZIX8",
    verifyLabel: "Vérifier sur Coursera"
  },
  {
    title: "Create Machine Learning Models in Microsoft Azure",
    org: "Microsoft · Coursera",
    date: "2 janvier 2026",
    categories: ["data"],
    file: "Certificats/Microsoft certification create machine learning model.pdf",
    verify: "https://coursera.org/verify/9RVMW2K1QJRW",
    verifyLabel: "Vérifier sur Coursera"
  },
  {
    title: "Initiez-vous au Deep Learning",
    org: "OpenClassrooms · INSA",
    date: "31 octobre 2025",
    reference: "n° 6543000396",
    categories: ["data"],
    file: "Certificats/Certificat Deep learning.pdf"
  },
  {
    title: "Analysez et nettoyez vos données avec R",
    org: "OpenClassrooms",
    date: "2 novembre 2025",
    reference: "n° 5998984806",
    categories: ["data"],
    file: "Certificats/Certificat analysez les données avec R.pdf"
  },
  {
    title: "Initiez-vous à Python pour l'analyse de données",
    org: "OpenClassrooms",
    date: "2 novembre 2025",
    reference: "n° 2455792267",
    categories: ["data", "prog"],
    file: "Certificats/python pour l'analyse des données.pdf"
  },
  {
    title: "Apprenez la programmation orientée objet avec Python",
    org: "OpenClassrooms",
    date: "4 novembre 2025",
    reference: "n° 6433189538",
    categories: ["prog"],
    file: "Certificats/POO avec python.pdf"
  },
  {
    title: "Perfectionnez votre maîtrise de SQL",
    org: "OpenClassrooms",
    date: "31 octobre 2025",
    reference: "n° 4124524652",
    categories: ["db"],
    file: "Certificats/Certificat SQL.pdf"
  },
  {
    title: "Implémentez vos bases de données relationnelles avec SQL",
    org: "OpenClassrooms",
    date: "2 novembre 2025",
    reference: "n° 3331752848",
    categories: ["db"],
    file: "Certificats/Certificat Implémentez base de données relationnelles avec SQL.pdf"
  },
  {
    title: "Initiez-vous à Linux",
    org: "OpenClassrooms",
    date: "28 octobre 2025",
    reference: "n° 8425651535",
    categories: ["sys"],
    file: "Certificats/Initiez-vous à linux.pdf"
  },
  {
    title: "Attestation de participation, Bootcamp IA & Machine Learning",
    org: "GalsenAI · Umef Tech Community",
    detail: "Participation au bootcamp. Le podium est une distinction à part.",
    categories: ["award", "data"],
    file: "Certificats/Certificat bootcamp Galsen AI.pdf"
  },
  {
    title: "3e prix, Hackathon 2026",
    org: "Dakar Institute of Technology",
    date: "2026",
    categories: ["award", "data"],
    file: "Certificats/Attestation Hackathon DIT - Oumar Keita.pdf"
  }
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function externalAnchor(href, label, className) {
  const link = document.createElement("a");
  link.className = className;
  link.href = /^https?:/i.test(href) ? href : encodeURI(href);
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function badgeList(items) {
  const list = document.createElement("ul");
  list.className = "badges";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  return list;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.categories = project.category;

    const top = document.createElement("div");
    top.className = "card-top";
    const category = document.createElement("p");
    category.className = "card-kicker";
    category.textContent = project.categoryLabel;
    top.appendChild(category);
    if (project.award) {
      const award = document.createElement("p");
      award.className = "gold-tag";
      award.textContent = project.award;
      top.appendChild(award);
    }
    card.appendChild(top);

    const title = document.createElement("h3");
    title.textContent = project.title;
    card.appendChild(title);

    const text = document.createElement("p");
    text.textContent = project.description;
    card.appendChild(text);
    card.appendChild(badgeList(project.stack));

    const actions = document.createElement("div");
    actions.className = "card-actions";
    actions.appendChild(externalAnchor(project.github, "Voir le code GitHub", "btn btn-primary"));
    if (project.demo) {
      actions.appendChild(externalAnchor(project.demo, "Tester l'application en ligne", "btn btn-line"));
    }
    card.appendChild(actions);
    grid.appendChild(card);
  });
}

function renderCertificates() {
  const grid = document.getElementById("certificate-grid");
  certificates.forEach((certificate) => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    if (certificate.categories.includes("award")) card.classList.add("certificate-card--award");
    card.dataset.categories = certificate.categories.join(" ");

    const kicker = document.createElement("p");
    kicker.className = "card-kicker";
    kicker.textContent = [certificate.org, certificate.date].filter(Boolean).join(" · ");
    card.appendChild(kicker);

    const title = document.createElement("h3");
    title.textContent = certificate.title;
    card.appendChild(title);

    if (certificate.detail) {
      const detail = document.createElement("p");
      detail.textContent = certificate.detail;
      card.appendChild(detail);
    }
    if (certificate.reference) {
      const reference = document.createElement("p");
      reference.className = "reference";
      reference.textContent = "Référence " + certificate.reference;
      card.appendChild(reference);
    }

    const actions = document.createElement("div");
    actions.className = "card-actions";
    actions.appendChild(externalAnchor(certificate.file, "Consulter le certificat (PDF)", "btn btn-primary"));
    if (certificate.verify) {
      actions.appendChild(externalAnchor(certificate.verify, certificate.verifyLabel, "btn btn-line"));
    }
    card.appendChild(actions);
    grid.appendChild(card);
  });
}

function bindFilters(group, grid, status, noun) {
  const buttons = Array.from(group.querySelectorAll("[data-filter]"));
  const cards = () => Array.from(grid.children);

  function apply(filter) {
    let visible = 0;
    cards().forEach((card) => {
      const categories = (card.dataset.categories || "").split(" ");
      const show = filter === "all" || categories.includes(filter);
      card.hidden = !show;
      if (show) visible += 1;
    });
    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (visible === 0) status.textContent = "Aucun " + noun + " affiché";
    else if (visible === 1) status.textContent = "1 " + noun + " affiché";
    else status.textContent = visible + " " + noun + "s affichés";
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => apply(button.dataset.filter));
  });
  apply("all");
}

function initTheme() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const meta = document.querySelector('meta[name="theme-color"]');

  function paint(theme) {
    root.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", dark ? "Activer le thème clair" : "Activer le thème sombre");
    if (meta) meta.setAttribute("content", dark ? "#071422" : "#f4f7f8");
  }

  paint(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  function onSystemChange(event) {
    if (!localStorage.getItem("theme")) paint(event.matches ? "dark" : "light");
  }
  if (media.addEventListener) media.addEventListener("change", onSystemChange);

  button.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    paint(next);
  });
}

function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("navigation");
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".visually-hidden").textContent = "Ouvrir le menu";
  }

  function openMenu() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.querySelector(".visually-hidden").textContent = "Fermer le menu";
  }

  toggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        const current = link.getAttribute("href") === "#" + entry.target.id;
        if (current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 });

  sections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-inview"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-inview");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;
  const slides = Array.from(root.querySelectorAll(".carousel__slide"));
  const controls = root.querySelector(".carousel__controls");
  const status = document.getElementById("leadership-status");
  const count = root.querySelector(".carousel__count");
  let index = 0;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    if (count) count.textContent = (index + 1) + " / " + slides.length;
    if (status) status.textContent = "Photo " + (index + 1) + " sur " + slides.length;
  }

  controls.hidden = false;
  root.querySelector("[data-carousel-prev]").addEventListener("click", () => show(index - 1));
  root.querySelector("[data-carousel-next]").addEventListener("click", () => show(index + 1));
  show(0);
}

function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const image = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const stage = document.getElementById("lightbox-stage");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  let index = 0;
  let zoom = 1;
  let lastTrigger = null;

  function render() {
    const trigger = triggers[index];
    const source = trigger.querySelector("img");
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    title.textContent = trigger.dataset.caption || source.alt;
    image.style.width = (zoom * 100) + "%";
    image.style.maxWidth = zoom === 1 ? "100%" : "none";
    stage.scrollTop = 0;
  }

  function open(trigger) {
    lastTrigger = trigger;
    index = triggers.indexOf(trigger);
    zoom = 1;
    render();
    dialog.showModal();
  }

  function move(step) {
    index = (index + step + triggers.length) % triggers.length;
    zoom = 1;
    render();
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => open(trigger));
  });

  document.getElementById("lightbox-close").addEventListener("click", () => dialog.close());
  document.getElementById("lightbox-prev").addEventListener("click", () => move(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => move(1));
  function setZoom(value) {
    zoom = value;
    image.style.width = (zoom * 100) + "%";
    image.style.maxWidth = zoom === 1 ? "100%" : "none";
  }

  document.getElementById("zoom-in").addEventListener("click", () => {
    setZoom(Math.min(2.5, Math.round((zoom + 0.25) * 100) / 100));
  });
  document.getElementById("zoom-out").addEventListener("click", () => {
    setZoom(Math.max(1, Math.round((zoom - 0.25) * 100) / 100));
  });
  document.getElementById("zoom-reset").addEventListener("click", () => setZoom(1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "+" || event.key === "=") { event.preventDefault(); document.getElementById("zoom-in").click(); }
    if (event.key === "-") { event.preventDefault(); document.getElementById("zoom-out").click(); }
  });
}

document.documentElement.classList.add("js");
renderProjects();
renderCertificates();
bindFilters(document.querySelector("#projets .filters"), document.getElementById("project-grid"), document.getElementById("project-status"), "projet");
bindFilters(document.querySelector("#certificats .filters"), document.getElementById("certificate-grid"), document.getElementById("certificate-status"), "certificat");
initTheme();
initNavigation();
initReveal();
initCarousel();
initLightbox();
