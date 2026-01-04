// DARK / LIGHT MODE
document.querySelector(".theme-toggle").onclick = () => {
  document.body.classList.toggle("light");
};

// SCROLL ANIMATION
const items = document.querySelectorAll(".card, .timeline-item");

window.addEventListener("scroll", () => {
  items.forEach(item => {
    if (item.getBoundingClientRect().top < window.innerHeight - 100) {
      item.style.opacity = 1;
      item.style.transform = "translateY(0)";
    }
  });
});
