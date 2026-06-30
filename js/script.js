document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initResponsiveNav();
  initSmoothScroll();
  initBackToTop();
  initNavbarScrollState();
  initActiveLinkOnScroll();
  initSkillBars();
  initScrollReveal();
  initFormValidation();
  initPetalCursor();
  initTypingEffect();
});

/* ---------- Tahun footer otomatis ---------- */
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ===================================================================
   1. RESPONSIVE NAVIGATION MENU
=================================================================== */
function initResponsiveNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll(".navbar__link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ===================================================================
   3. SMOOTH SCROLLING
=================================================================== */
function initSmoothScroll() {
  const navHeight = document.querySelector(".navbar")?.offsetHeight || 0;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    });
  });
}

/* ---------- Navbar berubah gaya saat discroll ---------- */
function initNavbarScrollState() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Highlight menu aktif berdasar posisi scroll ---------- */
function initActiveLinkOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".navbar__link");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ===================================================================
   4. BACK TO TOP BUTTON
=================================================================== */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const toggleVisibility = () => {
    btn.classList.toggle("is-visible", window.scrollY > 420);
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Animasi progress bar skill saat masuk viewport ---------- */
function initSkillBars() {
  const bars = document.querySelectorAll(".skillbar");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const fill = bar.querySelector(".skillbar__fill");
          const value = bar.getAttribute("data-skill") || "0";
          if (fill) fill.style.width = `${value}%`;
          obs.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* ---------- Reveal halus untuk kartu & blok saat discroll ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".about__card, .project-card, .experience__block, .contact__info, .contact__form"
  );
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ===================================================================
   2. FORM VALIDATION (Contact Form)
   Aturan:
   - Nama tidak boleh kosong
   - Email harus valid
   - Pesan minimal 10 karakter
=================================================================== */
function initFormValidation() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMsg = document.getElementById("formSuccess");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, message) {
    input.closest(".form-group")?.classList.add("has-error");
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    input.closest(".form-group")?.classList.remove("has-error");
    errorEl.textContent = "";
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (value === "") {
      setError(nameInput, nameError, "Nama tidak boleh kosong.");
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
      setError(emailInput, emailError, "Email tidak boleh kosong.");
      return false;
    }
    if (!emailPattern.test(value)) {
      setError(emailInput, emailError, "Format email tidak valid.");
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (value === "") {
      setError(messageInput, messageError, "Pesan tidak boleh kosong.");
      return false;
    }
    if (value.length < 10) {
      setError(messageInput, messageError, "Pesan minimal 10 karakter.");
      return false;
    }
    clearError(messageInput, messageError);
    return true;
  }

  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  nameInput.addEventListener("input", () => clearError(nameInput, nameError));
  emailInput.addEventListener("input", () => clearError(emailInput, emailError));
  messageInput.addEventListener("input", () => clearError(messageInput, messageError));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    successMsg.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
      successMsg.textContent = `Terima kasih, ${nameInput.value.trim()}! Pesanmu berhasil dikirim.`;
      form.reset();
    } else {
      successMsg.textContent = "";
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else if (!isMessageValid) messageInput.focus();
    }
  });
}

/* ---------- Kursor petal dekoratif (signature element, desktop only) ---------- */
function initPetalCursor() {
  const cursor = document.querySelector(".petal-cursor");
  if (!cursor) return;
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

  let hasMoved = false;

  window.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    if (!hasMoved) {
      cursor.classList.add("is-active");
      hasMoved = true;
    }
  });

  document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
  document.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
}

function initTypingEffect() {
  const text = document.getElementById("typing");
  if (!text) return;

  const words = [
    "Mahasiswi Ilmu Komputer Universitas Bumigora",
    "25010110128",
    "UI/UX Designer"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = words[wordIndex];

    if (!deleting) {
      text.textContent = current.substring(0, charIndex++);
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      text.textContent = current.substring(0, charIndex--);
      if (charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(type, deleting ? 50 : 100);
  }

  type();
}
const popup = document.getElementById("popup");
const popupImage = document.getElementById("popup-image");
const popupClose = document.querySelector(".popup-close");

document.querySelectorAll(".popup-img").forEach(img => {

    img.addEventListener("click", function(){

        popup.classList.add("show");
        popupImage.src = this.src;

    });

});

popupClose.addEventListener("click", function(){

    popup.classList.remove("show");

});

popup.addEventListener("click", function(e){

    if(e.target === popup){

        popup.classList.remove("show");

    }

});