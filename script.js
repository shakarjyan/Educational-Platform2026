const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const dropdownBtn = document.getElementById("dropdownBtn");
const subjectsDropdown = document.getElementById("subjectsDropdown");

dropdownBtn.addEventListener("click", () => {
  subjectsDropdown.classList.toggle("active");
});