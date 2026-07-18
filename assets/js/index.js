var scrollTopBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollTopBtn.classList.add("opacity-0", "invisible");
  }
});
scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
  });
});

// nav
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");
window.addEventListener("scroll", function () {
  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop) {
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }
      navLinks[i].classList.add("active");
    }
  }
});

// thame
var themeBtn = document.getElementById("theme-toggle-button");
var html = document.querySelector("html");

themeBtn.addEventListener("click", function () {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") == "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

var tabPortfolio = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");
for (var i = 0; i < tabPortfolio.length; i++) {
  tabPortfolio[i].addEventListener("click", function () {
    for (var j = 0; j < tabPortfolio.length; j++) {
      tabPortfolio[j].classList.remove("active");
    }
    this.classList.add("active");
    console.log(this.dataset.filter);
    var filter = this.dataset.filter;
    for (var a = 0; a < items.length; a++) {
      if (filter === "all" || items[a].dataset.category === filter) {
        items[a].style.display = "";
      } else {
        items[a].style.display = "none";
      }
    }
  });
}

// slider
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var cards = document.querySelectorAll(".testimonial-card");
var indicators = document.querySelectorAll(".carousel-indicator");

var currentSlide = 0;
var visibleCards = 3;
var move = 100 / visibleCards;
updateCarousel();
function updateCarousel() {
  console.log(carousel.style.transform);
  carousel.style.transform = `translateX(${currentSlide * move}%)`;

  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent", "scale-125", "active");
    indicators[i].classList.add("bg-slate-400");
  }

  indicators[currentSlide].classList.remove("bg-slate-400");
  indicators[currentSlide].classList.add("bg-accent", "scale-125", "active");
}
nextBtn.addEventListener("click", function () {
  currentSlide++;

  if (currentSlide == cards.length - visibleCards + 1) {
    currentSlide = 0;
  }

  updateCarousel();
});
prevBtn.addEventListener("click", function () {
  currentSlide--;

  if (currentSlide == -1) {
    currentSlide = cards.length - visibleCards;
  }

  updateCarousel();
});
for (var i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentSlide = Number(this.dataset.index);
    console.log(this.dataset.index);
    updateCarousel();
  });
}

var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.toggle("translate-x-full");
});
closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
});
document.addEventListener("click", function (e) {
  if (
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
  }
});

// color
var colors = [
  {
    primary: "#06b6d4",
    secondary: "#3b82f6",
    accent: "#8b5cf6",
  },
  {
    primary: "#3b82f6",
    secondary: "#2563eb",
    accent: "#60a5fa",
  },
  {
    primary: "#8b5cf6",
    secondary: "#7c3aed",
    accent: "#a78bfa",
  },
  {
    primary: "#ec4899",
    secondary: "#db2777",
    accent: "#f472b6",
  },
  {
    primary: "#f97316",
    secondary: "#ea580c",
    accent: "#fb923c",
  },
  {
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    primary: "#ef4444",
    secondary: "#dc2626",
    accent: "#f87171",
  },
  {
    primary: "#eab308",
    secondary: "#ca8a04",
    accent: "#facc15",
  },
];
var themeColorsGrid = document.getElementById("theme-colors-grid");
var savedThemeIndex = localStorage.getItem("themeIndex");
if (savedThemeIndex !== null) {
  var theme = colors[savedThemeIndex];
  document.documentElement.style.setProperty("--color-primary", theme.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    theme.secondary,
  );
  document.documentElement.style.setProperty("--color-accent", theme.accent);
}
for (var i = 0; i < colors.length; i++) {
  var theme = colors[savedThemeIndex];
  var colorButton = document.createElement("button");
  colorButton.style.backgroundColor = colors[i].primary;
  colorButton.classList.add(
    "w-10",
    "h-10",
    "rounded-full",
    "cursor-pointer",
    "border-2",
    "border-white",
  );
  colorButton.dataset.index = i;
  colorButton.addEventListener("click", function () {
    var theme = colors[this.dataset.index];
    document.documentElement.style.setProperty(
      "--color-primary",
      theme.primary,
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      theme.secondary,
    );
    document.documentElement.style.setProperty("--color-accent", theme.accent);
    localStorage.setItem("themeIndex", this.dataset.index);
  });
  themeColorsGrid.append(colorButton);
}

// fonts
var fontOptions = document.querySelectorAll(".font-option");
var savedFont = localStorage.getItem("font");
if (savedFont) {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );
  document.body.classList.add(`font-${savedFont}`);
  for (var i = 0; i < fontOptions.length; i++) {
    if (fontOptions[i].dataset.font == savedFont) {
      fontOptions[i].classList.remove(
        "border-slate-200",
        "dark:border-slate-700",
      );
      fontOptions[i].classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
    }
  }
}
for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      fontOptions[j].classList.add("border-slate-200", "dark:border-slate-700");
    }
    this.classList.remove("border-slate-200", "dark:border-slate-700");
    this.classList.add(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );
    var font = this.dataset.font;
    document
      .querySelector("body")
      .classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.querySelector("body").classList.add(`font-${font}`);
    localStorage.setItem("font", font);
  });
}
var resetButton = document.getElementById("reset-settings");
resetButton.addEventListener("click", function () {
  localStorage.removeItem("font");
  localStorage.removeItem("themeIndex");
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );
  for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].classList.remove(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );
  }
  for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].classList.add("dark:border-slate-700");
  }
  document.body.classList.add("font-cairo");
  document.documentElement.style.setProperty(
    "--color-primary",
    colors[0].primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors[0].secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    colors[0].accent,
  );
});
