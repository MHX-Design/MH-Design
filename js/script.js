// Project slider functionality
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("projectSlider");

  // Only run slider code if container exists (to avoid errors on pages without slider)
  if (container) {
    const leftArrow = document.querySelector(".slider-arrow.left");
    const rightArrow = document.querySelector(".slider-arrow.right");
    const scrollAmount = 424;

    // Function to update arrow states
    function updateArrowStates() {
      const scrollLeft = container.scrollLeft;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      // Hide/show left arrow based on position
      if (scrollLeft <= 0) {
        leftArrow.style.display = "none";
      } else {
        leftArrow.style.display = "block";
      }
      // Hide/show right arrow based on position
      if (scrollLeft >= maxScrollLeft - 1) {
        // -1 for rounding errors
        rightArrow.style.display = "none";
      } else {
        rightArrow.style.display = "block";
      }
    }
    // Initial arrow state check
    updateArrowStates();
    // Left arrow click handler
    leftArrow.addEventListener("click", () => {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
    // Right arrow click handler
    rightArrow.addEventListener("click", () => {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
    // Listen for scroll events to update arrow states
    container.addEventListener("scroll", updateArrowStates);
    // Listen for window resize to recalculate arrow states
    window.addEventListener("resize", updateArrowStates);
  }
});

//  Mobile nav script
function toggleMenu() {
  const menu = document.getElementById("menu");
  const hamburger = document.querySelector(".hamburger");
  menu.classList.toggle("active");
  hamburger.classList.toggle("is-open");
}

// Function to check if we're on mobile/tablet (768px and below)
function isMobileView() {
  return window.innerWidth <= 768;
}

// Close menu when navigation links are clicked with animation delay on mobile
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".ul-nav a");
  const menu = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      // Check if we're on mobile/tablet view
      if (isMobileView()) {
        // Prevent immediate navigation
        event.preventDefault();

        // Get the original href to navigate to later
        const href = this.href;

        // Add a class to trigger the hover state
        this.classList.add("mobile-clicked");

        // Wait for animation to complete, then navigate
        setTimeout(() => {
          // Close the menu
          menu.classList.remove("active");

          // Navigate to the page after a short additional delay
          setTimeout(() => {
            window.location.href = href;
          }, 100); // Small additional delay for smooth menu close
        }, 400); // Wait for hover animation (matches your CSS transition duration)
      } else {
        // On desktop, just close the menu normally (no delay needed)
        menu.classList.remove("active");
      }
    });
  });
});

// Close menu when clicking outside of it
document.addEventListener("click", function (event) {
  const menu = document.getElementById("menu");
  const hamburgerButton = document.querySelector(".hamburger");

  // Check if the menu is currently active
  if (menu.classList.contains("active")) {
    // Check if the click is outside the menu and not on the hamburger button
    if (
      !menu.contains(event.target) &&
      hamburgerButton &&
      !hamburgerButton.contains(event.target)
    ) {
      menu.classList.remove("active");
      document.querySelector(".hamburger").classList.remove("is-open");
    }
  }
});
// Active nav link
const navLinks = document.querySelectorAll(".li-nav a");
navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  const linkPath = href === "/" ? "/" : "/" + href;
  const currentPath = window.location.pathname;

  if (linkPath === currentPath) {
    link.classList.add("active");
  }
});

//Play videos when entering viewport

// Lazy autoplay videos — only play when in viewport
const lazyVideos = document.querySelectorAll("video[autoplay]");

const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {}); // catch needed for some browsers
      } else {
        video.pause();
      }
    });
  },
  {
    threshold: 0.25, // play when 25% visible
  },
);

lazyVideos.forEach((video) => {
  video.removeAttribute("autoplay"); // remove autoplay so browser doesn't preload
  video.setAttribute("preload", "none");
  videoObserver.observe(video);
});

// Motion word letter animation
document.querySelectorAll(".motion-word").forEach((el) => {
  el.innerHTML = [...el.textContent]
    .map(
      (char, i) => `<span style="animation-delay:${i * 0.15}s">${char}</span>`,
    )
    .join("");
});

// Shuffle homepage tiles, keeping the first few in place
const cardGrid = document.querySelector(".card-container");

if (cardGrid) {
  const PINNED = 0;// Number of cards to keep in place at the start of the grid
  const rest = [...cardGrid.children].slice(PINNED);

  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  cardGrid.append(...rest);
}
