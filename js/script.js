// Update footer year automatically
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Greeting message based on time
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (greeting) {
  if (hour < 12) {
    greeting.textContent = "Good morning! Welcome to my portfolio.";
  } else if (hour < 18) {
    greeting.textContent = "Good afternoon! Welcome to my portfolio.";
  } else {
    greeting.textContent = "Good evening! Welcome to my portfolio.";
  }
}

// Light / Dark mode with localStorage
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("portfolioTheme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("portfolioTheme", "light");
  }
});

// Back to Top button
const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});