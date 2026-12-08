
/* =========================================
   SAVORA — PREMIUM RESTAURANT WEBSITE
   Demo 09 | ECHOX Portfolio Collection
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const backToTop = document.getElementById("backToTop");
  const toast = document.getElementById("toast");

  // PRELOADER
  function hidePreloader() {
    preloader?.classList.add("hide");
  }

  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 2500);

  // CURRENT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  function closeMenu() {
    nav?.classList.remove("open");
    menuToggle?.classList.remove("active");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.setAttribute("aria-expanded", "false");

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link, .nav-reserve").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // HEADER SCROLL EFFECT
  function handleScroll() {
    const position = window.scrollY;

    header?.classList.toggle("scrolled", position > 40);
    backToTop?.classList.toggle("show", position > 450);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // BACK TO TOP
  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // TOAST NOTIFICATION
  let toastTimer;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // MENU CATEGORY FILTERS
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuCards = document.querySelectorAll(".menu-card");

  menuTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category;

      menuTabs.forEach(item => item.classList.remove("active"));
      tab.classList.add("active");

      menuCards.forEach(card => {
        const matches =
          category === "all" || card.dataset.category === category;

        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // RESERVATION DATE VALIDATION
  const bookingDate = document.getElementById("bookingDate");

  function setMinimumDate() {
    if (!bookingDate) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayString = `${year}-${month}-${day}`;

    bookingDate.min = todayString;
  }

  setMinimumDate();

  // RESERVATION FORM
  const reservationForm = document.getElementById("reservationForm");

  reservationForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!reservationForm.checkValidity()) {
      reservationForm.reportValidity();
      return;
    }

    const formData = new FormData(reservationForm);
    const selectedDate = formData.get("date");

    if (selectedDate < bookingDate.min) {
      showToast("Please select today or a future date.");
      return;
    }

    const reservation = {
      id: Date.now(),
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      date: selectedDate,
      time: formData.get("time"),
      guests: formData.get("guests"),
      request: formData.get("request").trim(),
      status: "Demo request — not confirmed",
      createdAt: new Date().toISOString()
    };

    try {
      const savedReservations = JSON.parse(
        localStorage.getItem("savora_reservations") || "[]"
      );

      if (!Array.isArray(savedReservations)) {
        throw new Error("Invalid reservation storage");
      }

      savedReservations.push(reservation);

      localStorage.setItem(
        "savora_reservations",
        JSON.stringify(savedReservations)
      );

      reservationForm.reset();
      showToast("Reservation request saved! (Demo only)");

    } catch (error) {
      console.error("Reservation storage error:", error);
      showToast("Unable to save request on this device.");
    }
  });

  // TESTIMONIAL SLIDER
  const reviews = [
    {
      text: "An absolutely beautiful experience. The food, atmosphere and service were exceptional. Every detail felt thoughtfully considered.",
      name: "Jessica Davis",
      role: "Regular Guest",
      initials: "JD"
    },
    {
      text: "The ambience was wonderful and the dishes were beautifully presented. A perfect place for a special evening.",
      name: "Michael Anderson",
      role: "Dining Guest",
      initials: "MA"
    },
    {
      text: "Excellent hospitality, delicious food and a memorable experience. SAVORA has quickly become one of my favourite places.",
      name: "Sophia Williams",
      role: "Regular Guest",
      initials: "SW"
    }
  ];

  let currentReview = 0;

  const reviewText = document.getElementById("reviewText");
  const reviewName = document.getElementById("reviewName");
  const reviewRole = document.getElementById("reviewRole");
  const reviewAvatar = document.getElementById("reviewAvatar");

  function updateReview() {
    const review = reviews[currentReview];

    if (reviewText) reviewText.textContent = `"${review.text}"`;
    if (reviewName) reviewName.textContent = review.name;
    if (reviewRole) reviewRole.textContent = review.role;
    if (reviewAvatar) reviewAvatar.textContent = review.initials;
  }

  document.getElementById("nextReview")?.addEventListener("click", () => {
    currentReview = (currentReview + 1) % reviews.length;
    updateReview();
  });

  document.getElementById("prevReview")?.addEventListener("click", () => {
    currentReview =
      (currentReview - 1 + reviews.length) % reviews.length;

    updateReview();
  });

  updateReview();

  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, {
      rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        closeMenu();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // IMAGE ERROR HANDLING
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      console.warn("Unable to load image:", img.src);
    });
  });

  // CONSOLE BRANDING
  console.log(
    "%c SAVORA %c A TASTE WORTH REMEMBERING ",
    "background:#C69B5B;color:#2B151B;padding:8px;font-weight:bold;",
    "background:#2B151B;color:#FFFFFF;padding:8px;"
  );

  console.log("Designed & developed by ECHOX.");

});
