/* =================================================================
   INTERACTIVE DATA STORE (INTERNSHIPS & CASE STUDIES)
   ================================================================= */

// Internships detailed achievements database
const internshipDetails = {
  aivariant: {
    period: "Jul 2025 – Apr 2026",
    title: "Data Science Intern",
    company: "AI Variant, Hyderabad",
    summary: "Built and evaluated advanced forecasting solutions, deploying Streamlit interactive applications under strict corporate verification standards.",
    bullets: [
      "Designed and trained regression algorithms to forecast hourly and daily bike rental demand, achieving optimized predictive metrics through iterative feature engineering.",
      "Conducted detailed data validation, residual validation, and boundary condition verification to ensure model robustness under extreme variations.",
      "Developed a real-time web deployment utilizing Streamlit with clean sliders and metrics cards, allowing users to enter custom weather parameters and see instant forecasts.",
      "Wrote and maintained complete software documentation including technical specification logs, weekly stakeholder reports, and system validation metrics."
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Regression Modeling", "ETL Pipelines"]
  },
  shiash: {
    period: "Sep – Nov 2024",
    title: "Data Science Intern",
    company: "Shiash Info Solutions Pvt. Ltd., Chennai",
    summary: "Developed customer risk and prediction models while translating raw tabular datasets into interactive dashboard analytics for stakeholders.",
    bullets: [
      "Engineered classification models to predict corporate bankruptcy risk and target customer retention trends, enhancing marketing efficiency by 15%.",
      "Designed high-fidelity interactive dashboards using Power BI and Tableau, integrating live datasets to present complex correlations in digestible charts.",
      "Wrote robust data cleaning and profiling workflows using Python, Pandas, and Matplotlib, ensuring clean, documented pipelines for downstream analysis.",
      "Collaborated with project managers in presenting analytics audits and visual intelligence reports to corporate stakeholders."
    ],
    tech: ["Python", "Pandas", "Power BI", "Tableau", "Matplotlib", "Classification Models", "Data Visualization"]
  },
  internpe: {
    period: "Sep – Oct 2023",
    title: "Python Programming Intern",
    company: "InternPE (AICTE-Recognised)",
    summary: "Created robust back-end automations and marketing reports by integrating Python scripts with Salesforce and Google Analytics.",
    bullets: [
      "Programmed backend automation scripts that pulled performance logs from Salesforce and Google Analytics, generating daily report summaries.",
      "Designed and deployed responsive dashboards in Python, eliminating manual analytical compiling work and reducing reporting latency.",
      "Debugged workflow exceptions in file reading and API connections to maintain consistent on-time delivery of email analytics."
    ],
    tech: ["Python", "REST APIs", "Google Analytics API", "Salesforce API", "Automation Scripts", "Data Compilation"]
  },
  vaultofcodes: {
    period: "Aug – Sep 2023",
    title: "Python Programming Intern",
    company: "VaultOfCodes (AICTE-Approved)",
    summary: "Collaborated in iterative development cycles, building high-responsiveness scripts and solving core logic and concurrency bugs.",
    bullets: [
      "Wrote back-end scripts to improve data retrieval speeds and responsive handling, contributing to a 15% increase in core platform user engagement.",
      "Resolved multiple critical concurrent file descriptor and I/O bugs, preventing silent data truncations in text conversions.",
      "Partnered with front-end engineers to implement neat UI integrations, participating in Agile sprints and testing methodologies."
    ],
    tech: ["Python", "I/O Optimization", "Concurrency Troubleshooting", "Debugging", "Agile Sprints", "Git"]
  }
};

// Projects detailed case-studies database
const projectDetails = {
  abr: {
    category: "AI & Full-Stack",
    title: "⚡ ABRJobsApplier",
    summary: "A premium full-stack job search utility incorporating Gemini AI to parse resumes, match job descriptions, and automatically generate high-fidelity, custom cover letters.",
    bullets: [
      "Integrates the Google Gemini AI API to perform real-time structural analysis on user resumes, highlighting technical gaps and matching keywords against target jobs.",
      "Automatically extracts text details from active job boards, compiling clean tabular databases of relevant opportunities.",
      "Generates hyper-tailored, professional cover letters and applications matching the exact tone of target firms.",
      "Designed a sleek, responsive dashboard built with semantic vanilla HTML, CSS grids, and Node.js backend controllers."
    ],
    tech: ["Node.js", "Express", "Gemini AI API", "JavaScript", "HTML5/CSS3", "REST APIs"],
    repo: "https://github.com/APPISETTYHARI/ABRJobsApplier"
  },
  pose: {
    category: "AI & Full-Stack",
    title: "📸 PoseSnapAR",
    summary: "AI-powered augmented reality pose-matching camera app executing real-time pose estimation and scoring completely in the browser.",
    bullets: [
      "Runs the lightweight Google TensorFlow MoveNet model client-side to extract 17 key human skeleton coordinates at 30+ FPS.",
      "Features a library of 18 curated poses with real-time feedback scoring vectors showing deviation angles.",
      "Packaged with Capacitor to deploy natively on Android, utilizing hardware camera acceleration.",
      "Zero-server architecture ensures total data privacy, keeping all camera captures fully on-device."
    ],
    tech: ["TensorFlow.js", "MoveNet", "Capacitor", "Vanilla JS", "HTML5 Canvas"],
    repo: "https://github.com/APPISETTYHARI/PoseSnapAR"
  },
  game: {
    category: "3D & Games",
    title: "🎮 Roofline Dash 3D",
    summary: "Sleek browser-based 3D endless runner game showcasing high-fidelity graphics at 60 FPS, built entirely with Three.js.",
    bullets: [
      "Loads and renders 69 highly optimized, distinct GLTF assets utilizing WebGL for desktop-grade performance in mobile browsers.",
      "Features real-time collision detection vectors, ambient particle effects, and progressive difficulty pacing.",
      "Incorporates a glassmorphism dashboard tracking live score points, multipliers, and audio sound toggles."
    ],
    tech: ["Three.js", "WebGL", "GLTF Rendering", "Vanilla JS", "HTML5 Audio"],
    repo: "https://github.com/APPISETTYHARI/Roofline-Dash-3D-Runner"
  },
  thermal: {
    category: "Mobile & Security",
    title: "🔥 ThermalGuardian",
    summary: "A premium Android utility designed to monitor battery temperature in real-time and execute automatic hardware emergency mitigation actions.",
    bullets: [
      "Implements background services tracking battery parameters, voltage thresholds, and charge cycles.",
      "Automatically triggers emergency push alerts and stops background operations when critical thermal boundaries are crossed.",
      "Designed with beautiful Material Design guidelines featuring glassmorphic dials, graphs, and clean notification protocols."
    ],
    tech: ["Kotlin", "Android SDK", "Background Services", "Material Design", "Notification API"],
    repo: "https://github.com/APPISETTYHARI/ThermalGuardian"
  },
  blockchain: {
    category: "Mobile & Security",
    title: "🔗 Blockchain Health Security",
    summary: "A decentralized smart contract security framework protecting healthcare monitoring systems from insider leaks and data alterations.",
    bullets: [
      "Deploys smart contract ledger audit logs using Bouncy Castle cryptographic hashing algorithms, establishing total record integrity.",
      "Designed patient database tables in MySQL, connected through JSP dynamic web portals.",
      "Performs automatic intrusion checks by cross-verifying transaction hashes against the audit chain on every query."
    ],
    tech: ["Java", "JSP", "Smart Contracts", "MySQL", "SHA-256 Hashing", "Bouncy Castle"],
    repo: "https://github.com/APPISETTYHARI/Blockchain-Based-Logging-to-Defeat-Malicious-Insiders"
  },
  bike: {
    category: "Data Science & ML",
    title: "🚲 Bike Rental Prediction",
    summary: "End-to-end data science machine learning regression forecasting model, predicting dynamic rental demand curves.",
    bullets: [
      "Conducted extensive Exploratory Data Analysis (EDA) on dataset metrics, solving outlier distributions and validating normality.",
      "Implemented and evaluated multiple regression algorithms, identifying the optimal solution through R-squared and MSE metrics.",
      "Built and deployed an interactive GUI using Streamlit, enabling live parameters sliders to instantly forecast rental volume."
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Regression algorithms"],
    repo: "https://github.com/APPISETTYHARI/Project-1-Bike-Rental-Regression"
  },
  bankruptcy: {
    category: "Data Science & ML",
    title: "🏢 Bankruptcy Predictor",
    summary: "High-accuracy corporate risk classification system designed to predict corporate financial health.",
    bullets: [
      "Trained classification models (SVM, Random Forest) achieving outstanding recall metrics to minimize false negatives.",
      "Analyzed features using PCA (Principal Component Analysis) to minimize overfitting and decrease runtime memory foot-print.",
      "Created a Streamlit interactive web page featuring detailed graphs showing bankruptcy risk parameters."
    ],
    tech: ["Python", "Scikit-Learn", "PCA", "Pandas", "Streamlit", "Classification algorithms"],
    repo: "https://github.com/APPISETTYHARI/Project-3-Bankruptcy-Prevention"
  }
};

/* =================================================================
   NAVIGATION & MOBILE MENU LOGIC
   ================================================================= */
const navbar = document.getElementById("navbar");
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-item");

// Add glassmorphic scrolled styling
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  highlightCurrentSection();
});

// Mobile menu toggle
burgerBtn.addEventListener("click", () => {
  burgerBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking nav item
navItems.forEach(item => {
  item.addEventListener("click", () => {
    burgerBtn.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Highlight nav items on scroll (Active section observer)
const sections = document.querySelectorAll("section");
function highlightCurrentSection() {
  let scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
      navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("href") === `#${section.id}`) {
          item.classList.add("active");
        }
      });
    }
  });
}

/* =================================================================
   THEME SWITCHER LOGIC
   ================================================================= */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load preferred theme on startup
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
if (savedTheme === "light") {
  body.classList.remove("dark-mode");
  body.classList.add("light-mode");
} else {
  body.classList.remove("light-mode");
  body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    localStorage.setItem("portfolio-theme", "light");
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    localStorage.setItem("portfolio-theme", "dark");
  }
});

/* =================================================================
   DYNAMIC TYPEWRITER (HERO SUBTITLE)
   ================================================================= */
const typewriterElement = document.getElementById("typewriter");
const roles = ["Data Scientist", "Machine Learning Engineer", "Full-Stack Python Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 100;

function handleTypewriter() {
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typeDelay = 50;
  } else {
    typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typeDelay = 100;
  }
  
  if (!isDeleting && charIndex === currentRole.length) {
    typeDelay = 2000; // Delay before deleting
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeDelay = 500; // Pause before typing next
  }
  
  setTimeout(handleTypewriter, typeDelay);
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(handleTypewriter, 1000);
});

/* =================================================================
   PROJECT CATEGORIZATION FILTER LOGIC
   ================================================================= */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active state
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    const filterValue = btn.getAttribute("data-filter");
    
    projectCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      
      // Smooth filter transition
      if (filterValue === "all" || cardCategory === filterValue) {
        card.style.display = "flex";
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "scale(1)";
        }, 50);
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(0.95)";
        setTimeout(() => {
          card.style.display = "none";
        }, 300);
      }
    });
  });
});

/* =================================================================
   INTERACTION DETAILS MODALS (OPEN & CLOSE)
   ================================================================= */

// Internship modal triggers
const expModal = document.getElementById("expModal");
const expModalBody = document.getElementById("expModalBody");

function openExpModal(key) {
  const data = internshipDetails[key];
  if (!data) return;
  
  let techBadges = data.tech.map(t => `<span class="tag">${t}</span>`).join("");
  let bulletLines = data.bullets.map(b => `<li>${b}</li>`).join("");
  
  expModalBody.innerHTML = `
    <div class="modal-header">
      <span>${data.period}</span>
      <h2>${data.title}</h2>
      <h3 style="color: var(--text-secondary); font-size: 1.1rem; font-weight: 500; margin-top: 4px;">@ ${data.company}</h3>
    </div>
    <div class="modal-body">
      <p style="font-weight: 500; margin-bottom: 20px;">${data.summary}</p>
      <h3>Core Achievements</h3>
      <ul>
        ${bulletLines}
      </ul>
      <h3>Skills & Competencies Acquired</h3>
      <div class="tags-container">
        ${techBadges}
      </div>
      <button class="btn btn-outline" style="width: 100%; justify-content: center;" onclick="closeExpModal()">Close Window</button>
    </div>
  `;
  
  expModal.style.display = "flex";
  body.style.overflow = "hidden"; // Disable background scrolling
}

function closeExpModal() {
  expModal.style.display = "none";
  body.style.overflow = "auto";
}

// Project case-study modal triggers
const projModal = document.getElementById("projModal");
const projModalBody = document.getElementById("projModalBody");

function openProjModal(key) {
  const data = projectDetails[key];
  if (!data) return;
  
  let techBadges = data.tech.map(t => `<span class="tag">${t}</span>`).join("");
  let bulletLines = data.bullets.map(b => `<li>${b}</li>`).join("");
  
  projModalBody.innerHTML = `
    <div class="modal-header">
      <span>${data.category}</span>
      <h2>${data.title}</h2>
    </div>
    <div class="modal-body">
      <p style="font-weight: 500; margin-bottom: 20px;">${data.summary}</p>
      <h3>Technical Implementations</h3>
      <ul>
        ${bulletLines}
      </ul>
      <h3>Tech Stack Details</h3>
      <div class="tags-container">
        ${techBadges}
      </div>
      <a href="${data.repo}" target="_blank" class="btn btn-primary btn-modal-action">
        <i class="fa-brands fa-github"></i> View GitHub Repository
      </a>
    </div>
  `;
  
  projModal.style.display = "flex";
  body.style.overflow = "hidden";
}

function closeProjModal() {
  projModal.style.display = "none";
  body.style.overflow = "auto";
}

// Close modals when clicking backdrop
window.addEventListener("click", (e) => {
  if (e.target === expModal) closeExpModal();
  if (e.target === projModal) closeProjModal();
});

/* =================================================================
   CONTACT FORM SUBMISSION HANDLER
   ================================================================= */
const contactForm = document.getElementById("contactForm");
const formSuccessCard = document.getElementById("formSuccessCard");
const submitBtn = document.getElementById("submitBtn");

function handleFormSubmit(event) {
  event.preventDefault();
  
  // Visual validation indicator
  submitBtn.disabled = true;
  submitBtn.querySelector(".btn-text").textContent = "Preparing Mailer...";
  submitBtn.querySelector("i").className = "fa-solid fa-spinner fa-spin";
  
  setTimeout(() => {
    // Retrieve form values
    const name = document.getElementById("formName").value;
    const email = document.getElementById("formEmail").value;
    const subject = document.getElementById("formSubject").value;
    const message = document.getElementById("formMessage").value;
    
    // Construct Mailto parameters
    const emailTo = "ajay6301311964hari@gmail.com";
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry: ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Hello Hari,\n\n${message}\n\nFrom,\nName: ${name}\nEmail: ${email}`
    );
    
    // Open standard mail client
    window.location.href = `mailto:${emailTo}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Smoothly show success panel
    contactForm.style.opacity = "0";
    setTimeout(() => {
      contactForm.style.display = "none";
      formSuccessCard.style.display = "flex";
      setTimeout(() => {
        formSuccessCard.style.opacity = "1";
      }, 50);
    }, 300);
  }, 1200);
}

function resetContactForm() {
  contactForm.reset();
  formSuccessCard.style.opacity = "0";
  setTimeout(() => {
    formSuccessCard.style.display = "none";
    contactForm.style.display = "block";
    setTimeout(() => {
      contactForm.style.opacity = "1";
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn-text").textContent = "Send Message";
      submitBtn.querySelector("i").className = "fa-solid fa-paper-plane";
    }, 50);
  }, 300);
}
