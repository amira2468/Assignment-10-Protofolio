let currentIndex = 0;
let autoSlideInterval = null;

const carousel = document.getElementById('testimonials-carousel');
const testimonialCards = carousel.querySelectorAll('.testimonial-card');
const nextBtn = document.getElementById('next-testimonial');
const prevBtn = document.getElementById('prev-testimonial');
const indicators = document.querySelectorAll('.carousel-indicator');
const mobile = document.getElementById('mobile');
const mobileMenu = document.getElementById('mobile-menu');
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");
const customSelects = document.querySelectorAll('.custom-select-wrapper');
const scrollBtn = document.getElementById('scroll-to-top');
const settingsToggle = document.getElementById('settings-toggle');
const settingsSidebar = document.getElementById('settings-sidebar');
const closeSettings = document.getElementById('close-settings');
const themeToggleButton = document.getElementById('theme-toggle-button');
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

///////////////////////////////////////////////////////////////////////////// Navbar active link on scroll
window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;
  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute("id");
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active-link");
        }
      });
    }
  });
});

//////////////////////////////////////////////////////////////////////// Carousel functions/////////////////حاولت بأكتر من طريقه انه يشتغل كويس وبردوا
function updateCarousel(index) {
  testimonialCards.forEach((card, i) => {
    card.style.transform = `translateX(-${index * 100}%)`;
    card.style.transition = 'transform 0.5s ease';
  });

  indicators.forEach((ind, i) => {
    ind.setAttribute('aria-selected', i === index);
    ind.classList.toggle('bg-accent', i === index);
    ind.classList.toggle('bg-slate-400', i !== index);
  });
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonialCards.length;
    updateCarousel(currentIndex);
  }, 5000);
}

function stopAutoSlide() {
  if (autoSlideInterval) clearInterval(autoSlideInterval);
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % testimonialCards.length;
  updateCarousel(currentIndex);
  startAutoSlide();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
  updateCarousel(currentIndex);
  startAutoSlide();
});

indicators.forEach((ind, i) => {
  ind.addEventListener('click', () => {
    currentIndex = i;
    updateCarousel(currentIndex);
    startAutoSlide();
  });
});

updateCarousel(currentIndex);
startAutoSlide();

//////////////////////////////////////////////////////////////////////////////////// Custom Select
customSelects.forEach(wrapper => {
  const select = wrapper.querySelector('.custom-select');
  const optionsContainer = wrapper.querySelector('.custom-options');
  const selectedText = select.querySelector('.selected-text');

  select.addEventListener('click', () => {
    const expanded = select.getAttribute('aria-expanded') === 'true';
    select.setAttribute('aria-expanded', !expanded);
    optionsContainer.classList.toggle('hidden');
  });

  const options = wrapper.querySelectorAll('.custom-option');
  options.forEach(option => {
    option.addEventListener('click', () => {
      selectedText.textContent = option.textContent;
      select.setAttribute('aria-expanded', false);
      optionsContainer.classList.add('hidden');
    });
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      select.setAttribute('aria-expanded', false);
      optionsContainer.classList.add('hidden');
    }
  });
});

////////////////////////////////////////////////////////////////////////// Scroll to Top Button
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove('invisible', 'opacity-0');
    scrollBtn.classList.add('opacity-100');
  } else {
    scrollBtn.classList.add('invisible', 'opacity-0');
    scrollBtn.classList.remove('opacity-100');
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

//////////////////////////////////////////////////////////// Settings Sidebar Toggle
settingsToggle.addEventListener('click', () => {
  const isOpen = settingsSidebar.classList.contains('translate-x-0');
  if (isOpen) {
    settingsSidebar.classList.remove('translate-x-0');
    settingsSidebar.classList.add('translate-x-full');
    settingsToggle.setAttribute('aria-expanded', false);
  } else {
    settingsSidebar.classList.remove('translate-x-full');
    settingsSidebar.classList.add('translate-x-0');
    settingsToggle.setAttribute('aria-expanded', true);
  }
});

closeSettings.addEventListener('click', () => {
  settingsSidebar.classList.remove('translate-x-0');
  settingsSidebar.classList.add('translate-x-full');
  settingsToggle.setAttribute('aria-expanded', false);
});

///////////////////////////////////////////////////////////////////// Dark Mode
themeToggleButton.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  themeToggleButton.setAttribute(
    'aria-pressed',
    document.documentElement.classList.contains('dark')
  );
});

////////////////////////////////////////////////////////////////////////// Mobile Menu
mobile.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  mobile.classList.toggle('open');
});

//////////////////////////////////////////////////////////////////// Gradient and primary/secondary colors
const elements = document.querySelectorAll(
  ".text-primary, .text-secondary, .border-primary, .border-secondary, .from-primary, .to-primary, .from-secondary, .to-secondary"
);
const colors = ["#6366F1", "#8B5CF6"];

elements.forEach((el, index) => {
  const color = colors[index % colors.length];
  if (el.classList.contains("text-primary") || el.classList.contains("text-secondary")) {
    if (el.classList.contains("bg-clip-text")) {
      el.style.background = `linear-gradient(to right, ${color}, ${color})`;
      el.style.webkitBackgroundClip = "text";
      el.style.color = "transparent";
    } else {
      el.style.color = color;
    }
  }
  if (el.classList.contains("border-primary") || el.classList.contains("border-secondary")) {
    el.style.borderColor = color;
  }
  if (
    el.classList.contains("from-primary") || el.classList.contains("from-secondary") ||
    el.classList.contains("to-primary") || el.classList.contains("to-secondary")
  ) {
    el.style.background = `linear-gradient(to right, ${color}, ${color})`;
  }
});

/////////////////////////////////////////////////////////////////////////// Portfolio Filter
portfolioItems.forEach(item => {
  item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
});
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    portfolioItems.forEach((item) => {
      const category = item.dataset.category;
      if (filter === "all" || category === filter) {
        item.style.display = "block";
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, 50); 
      } else {
        item.style.opacity = "0";
        item.style.transform = "scale(0.95)";
        setTimeout(() => {
          item.style.display = "none";
        }, 500);
      }
    });
  });
});

                                                        // Settings Sidebar, Fonts, Colors, Reset////
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("settings-sidebar");
  const openBtn = document.getElementById("open-settings");
  const closeBtn = document.getElementById("close-settings");
  const resetBtn = document.getElementById("reset-settings");

  openBtn?.addEventListener("click", () => {
    sidebar.classList.remove("translate-x-full");
    sidebar.setAttribute("aria-hidden", "false");
  });

  closeBtn?.addEventListener("click", () => {
    sidebar.classList.add("translate-x-full");
    sidebar.setAttribute("aria-hidden", "true");
  });

  const fontButtons = document.querySelectorAll(".font-option");
  fontButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const font = btn.dataset.font;
      fontButtons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
      document.documentElement.classList.remove("font-alexandria","font-tajawal","font-cairo");
      document.documentElement.classList.add(`font-${font}`);
    });
  });

  const colors = ["#6366f1","#22c55e","#0ea5e9","#f97316","#ef4444","#8b5cf6","#14b8a6","#eab308"];
  const colorsGrid = document.getElementById("theme-colors-grid");
  colors.forEach(color => {
    const btn = document.createElement("button");
    btn.className = "w-10 h-10 rounded-full border-2 border-white shadow";
    btn.style.backgroundColor = color;
    btn.setAttribute("aria-label", "اختيار لون");
    btn.addEventListener("click", () => {
      document.documentElement.style.setProperty("--primary", color);
    });
    colorsGrid.appendChild(btn);
  });

  resetBtn.addEventListener("click", () => {
    document.documentElement.classList.remove("font-alexandria","font-cairo");
    document.documentElement.classList.add("font-tajawal");
    document.documentElement.style.setProperty("--primary", "#6366f1");
    fontButtons.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-checked", "false");
    });
    fontButtons[1]?.classList.add("active");
  });
})