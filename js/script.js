// ===============================
// FORCE START FROM TOP ON REFRESH
// ===============================
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
  history.replaceState(null, null, " ");
});



// ===============================
// NAVBAR SCROLL EFFECT
// ===============================
const navbar = document.querySelector(".navbar-main");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===============================
// MOBILE TOGGLE
// ===============================
const menuToggle = document.getElementById("menuToggle");
const navbarMenu = document.getElementById("navbarMenu");

menuToggle.addEventListener("click", () => {
  navbarMenu.classList.toggle("active");
});



// Skill Animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".skill-progress").forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      const width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    }
  });
});


// Scroll Reveal
const revealElements = document.querySelectorAll("section, .project-card, .education-card, .timeline-content");

function revealOnScroll() {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// Initial hidden state
revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.8s ease";
});


document.getElementById("year").textContent = new Date().getFullYear();


// animation //


    const cursor = document.querySelector(".custom-cursor");
    const dot = document.querySelector(".custom-cursor-dot");

    /* TARGET POSITION */

    let mouseX = 0;
    let mouseY = 0;

    /* CURRENT POSITION */

    let cursorX = 0;
    let cursorY = 0;

    /* DOT POSITION */

    let dotX = 0;
    let dotY = 0;

    /* MOUSE MOVE */

    window.addEventListener("mousemove", (e) => {

      mouseX = e.clientX;
      mouseY = e.clientY;

    });

    /* SMOOTH ANIMATION */

    function animateCursor() {

      /* OUTER CURSOR SMOOTH */

      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;

      cursor.style.left = cursorX + "px";
      cursor.style.top = cursorY + "px";

      /* DOT FASTER */

      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;

      dot.style.left = dotX + "px";
      dot.style.top = dotY + "px";

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    /* HOVER EFFECT */

    const hoverItems = document.querySelectorAll(
      "a, button, .project-card, .contact-item, .social-links a"
    );

    hoverItems.forEach((item) => {

      item.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
      });

      item.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
      });

    });

    /* CLICK EFFECT */

    window.addEventListener("mousedown", () => {
      cursor.classList.add("click");
    });

    window.addEventListener("mouseup", () => {
      cursor.classList.remove("click");
    });

  