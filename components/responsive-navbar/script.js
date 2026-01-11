const btn = document.getElementById("menuBtn");
const links = document.getElementById("links");

btn.addEventListener("click", () => {
  links.classList.toggle("open");
});
