// script.js
// All interactive behaviours for Allen's portfolio
// -------------------------------------------------
// ------------------------------
// Supabase client
// ------------------------------
const SUPABASE_URL = "https://eepbiyehvsdbtmnhvgiu.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVlcGJpeWVodnNkYnRtbmh2Z2l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MDkzMjMsImV4cCI6MjA3OTQ4NTMyM30.vcG303LxfW8ad3rf7QNjk7csxf30xXVy_4fD9AMdB0A";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener("DOMContentLoaded", () => {
  // Init AOS fade-ins
  if (window.AOS) {
    AOS.init({
      once: true,
      offset: 80,
    });
  }

  initTypingEffect();
  initParallaxAbout();
  initTiltCards();
  initProjectModal();
  initCursorParticles();
  initThemeToggle();
  initSectionIndicator();
  initContactForm();
  initAiAssistant();
});

/* ------------------------------
   Typing Effect (hero intro)
------------------------------ */
function initTypingEffect() {
  const el = document.getElementById("intro-typing");
  if (!el) return;
  const fullText = el.textContent.trim();
  el.textContent = "";
  let i = 0;
  (function type() {
    if (i <= fullText.length) {
      el.textContent = fullText.slice(0, i++);
      setTimeout(type, 22);
    }
  })();
}

/* ------------------------------
   Parallax for About section
------------------------------ */
function initParallaxAbout() {
  const layers = document.querySelectorAll(".about-page .parallax-layer");
  if (!layers.length) return;
  window.addEventListener("scroll", () => {
    const aboutEl = document.getElementById("about");
    if (!aboutEl) return;
    const r = aboutEl.getBoundingClientRect();
    const offset = (window.innerHeight / 2 - (r.top + r.height / 2)) / 40;
    layers.forEach((layer, index) => {
      layer.style.transform = `translateY(${offset * (index + 1) * 3}px)`;
    });
  });
}

/* ------------------------------
   Tilt Cards (hero & projects)
------------------------------ */
function initTiltCards() {
  const tiltElements = document.querySelectorAll(".tilt-card, [data-tilt]");
  tiltElements.forEach((card) => {
    const strength = 12;
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x - rect.width / 2) / rect.width) * strength;
      const rotateX = -((y - rect.height / 2) / rect.height) * strength;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

/* ------------------------------
   Project Modal & Card Redirect
------------------------------ */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  const closeBtn = document.querySelector(".project-modal-close");

  if (!modal) return;

  const projectDetails = {
    ngo: {
      title: "NGO CONNECT",
      body:
        "NGO CONNECT bridges donors, volunteers and NGOs through transparent contribution, progress tracking, and cause-based support.",
    },
    portfolio: {
      title: "Personal Portfolio Website",
      body:
        "A responsive portfolio built using HTML, CSS and JS with animations, micro-interactions and performance-optimized UI.",
    },
  };

  // open modal
  document.querySelectorAll(".project-more").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent opening link
      const card = btn.closest(".project-card");
      const key = card.dataset.project;
      const d = projectDetails[key];
      if (!d) return;
      titleEl.textContent = d.title;
      bodyEl.textContent = d.body;
      modal.classList.add("active");
    });
  });

  // close modal
  closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });

  // open project links on card click
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const url = card.dataset.url;
      if (!url) return;
      if (url === "reload") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => location.reload(), 450);
      } else {
        window.open(url, "_blank");
      }
    });
  });
}

/* ------------------------------
   Cursor Particles
------------------------------ */
function initCursorParticles() {
  const canvas = document.getElementById("cursor-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  });
  addEventListener("mousemove", (e) => {
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        life: 60,
      });
    }
  });
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,58,237,${p.life / 60})`;
      ctx.fill();
    });
    particles = particles.filter((p) => p.life > 0);
    requestAnimationFrame(draw);
  })();
}

/* ------------------------------
   Theme Toggle + Auto Mode
------------------------------ */
function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  const saved = localStorage.getItem("allen-theme");
  if (saved) document.body.classList.toggle("light-theme", saved === "light");
  else if (matchMedia("(prefers-color-scheme: light)").matches)
    document.body.classList.add("light-theme");
  const updateIcon = () =>
    (toggle.textContent = document.body.classList.contains("light-theme")
      ? "☀️"
      : "🌙");
  updateIcon();
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem(
      "allen-theme",
      document.body.classList.contains("light-theme") ? "light" : "dark"
    );
    updateIcon();
  });
}

/* ------------------------------
   Section Indicator
------------------------------ */
function initSectionIndicator() {
  const dots = document.querySelectorAll(".indicator-dot");
  const ids = ["home", "about", "achievements", "portfolio", "contact"];
  const sections = ids.map((id) => document.getElementById(id));
  const activate = (id) =>
    dots.forEach((dot) =>
      dot.classList.toggle("active", dot.dataset.section === id)
    );
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && activate(e.target.id)),
    { threshold: 0.4 }
  );
  sections.forEach((s) => s && observer.observe(s));
}

/* ------------------------------
   Contact Form
------------------------------ */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const emailInput = document.getElementById("email");
  const successWrapper = document.getElementById("success-wrapper");

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      emailInput.focus();
      return;
    }

    try {
      // 🔹 save to Supabase
      const { error } = await supabaseClient
        .from("contact_messages")
        .insert([{ name, email, message }]);

      if (error) {
        console.error("Supabase insert error:", error);
        alert("Something went wrong while sending your message. Please try again.");
        return;
      }

      // 🔹 if success: show Lottie animation + reset form
      successWrapper.classList.add("active");
      setTimeout(() => {
        successWrapper.classList.remove("active");
      }, 5000);

      form.reset();
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Unexpected error. Please try again later.");
    }
  });
}


/* ------------------------------
   AI Assistant
------------------------------ */
function initAiAssistant() {
  const toggleBtn = document.getElementById("ai-toggle");
  const panel = document.getElementById("ai-panel");
  const closeBtn = document.getElementById("ai-close");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const messages = document.getElementById("ai-messages");
  if (!toggleBtn || !panel) return;
  const open = () => {
    panel.classList.add("active");
    panel.setAttribute("aria-hidden", "false");
    setTimeout(() => input?.focus(), 150);
  };
  const close = () => {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
  };
  toggleBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  addEventListener("keydown", (e) => e.key === "Escape" && close());
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, "user");
    setTimeout(() => addMsg(reply(text), "bot"), 200);
    input.value = "";
  });

  function addMsg(text, type) {
    const div = document.createElement("div");
    div.className = `ai-message ai-message-${type}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function reply(q) {
    q = q.toLowerCase();
    if (q.includes("who are you") || q.includes("about")) return "Allen is a Computer Engineering student at Fr. CRCE, passionate about cybersecurity, web development, and sports.";
    if (q.includes("skills")) return "Allen’s skills include C, HTML, CSS, JavaScript, leadership, teamwork and public speaking.";
    if (q.includes("projects")) return "Projects include NGO CONNECT and this personal portfolio website.";
    if (q.includes("achievements")) return "Top 10 in school, multiple sports awards, Bit & Build hackathon participant, elocution winner.";
    if (q.includes("contact") || q.includes("email")) return "You can reach Allen at allenthavar7@gmail.com via the Contact section.";
    return "Ask me about Allen’s skills, projects, achievements, or contact details.";
  }
}
