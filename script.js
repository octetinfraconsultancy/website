const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (!isOpen) {
      navMenu.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
    }
  });
}

const navDropdowns = document.querySelectorAll(".nav-menu details.nav-dropdown");
navDropdowns.forEach((dropdown) => {
  dropdown.addEventListener("toggle", () => {
    if (!dropdown.open) return;
    navDropdowns.forEach((other) => {
      if (other !== dropdown) other.removeAttribute("open");
    });
  });
});

document.addEventListener("click", (event) => {
  if (!navMenu) return;
  if (navMenu.contains(event.target) || navToggle?.contains(event.target)) return;
  navMenu.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
});

const revealItems = document.querySelectorAll(".card, .section-head, .split, .cta-band, .form-shell");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});

const forms = document.querySelectorAll("form[data-form]");
forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const success = form.querySelector(".form-success");
    if (success) success.hidden = false;
    form.reset();
  });
});

const propertyFilterForm = document.querySelector("form.filter-bar");
if (propertyFilterForm) {
  const propertyCards = Array.from(document.querySelectorAll(".property-card"));
  propertyFilterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchValue = (propertyFilterForm.querySelector('input[type="search"]')?.value || "").trim().toLowerCase();
    const selects = Array.from(propertyFilterForm.querySelectorAll("select"));
    const values = selects.map((s) => (s.value || "").trim());
    const [categoryValue, typeValue, budgetValue, verificationValue] = values;

    propertyCards.forEach((card) => {
      const text = (card.textContent || "").toLowerCase();
      const matchesSearch = !searchValue || text.includes(searchValue);
      const matchesCategory = !categoryValue || (card.dataset.category || "") === categoryValue;
      const matchesType = !typeValue || (card.dataset.type || "") === typeValue;
      const matchesBudget = !budgetValue || (card.dataset.budget || "") === budgetValue;
      const matchesVerification = !verificationValue || (card.dataset.verification || "") === verificationValue;

      card.style.display = (matchesSearch && matchesCategory && matchesType && matchesBudget && matchesVerification) ? "" : "none";
    });
  });
}
