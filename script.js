const calendarDays = document.querySelector(".calendar-days");
const monthLabel = document.querySelector(".calendar-month");
const calendarSelection = document.querySelector(".calendar-selection");
const monthButtons = document.querySelectorAll("[data-month-step]");
const today = new Date();
today.setHours(0, 0, 0, 0);
const firstAllowedDate = new Date(today);
firstAllowedDate.setDate(firstAllowedDate.getDate() + 4);
let shownMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = null;

function isAvailable(date) {
  const weekdays = [2, 4, 6];
  return date >= firstAllowedDate && weekdays.includes(date.getDay());
}

function formatDate(date, options) {
  return new Intl.DateTimeFormat("sk-SK", options).format(date);
}

function renderCalendar() {
  if (!calendarDays || !monthLabel) {
    return;
  }

  monthLabel.textContent = formatDate(shownMonth, { month: "long", year: "numeric" });
  calendarDays.replaceChildren();

  const year = shownMonth.getFullYear();
  const month = shownMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7;

  for (let cell = 0; cell < cellCount; cell += 1) {
    const day = cell - offset + 1;
    const button = document.createElement("button");
    button.className = "calendar-day";
    button.type = "button";

    if (day < 1 || day > daysInMonth) {
      button.disabled = true;
      button.tabIndex = -1;
      button.setAttribute("aria-hidden", "true");
    } else {
      const date = new Date(year, month, day);
      button.textContent = String(day);
      button.setAttribute("aria-label", formatDate(date, {
        weekday: "long",
        day: "numeric",
        month: "long"
      }));

      if (isAvailable(date)) {
        button.classList.add("is-available");
        button.setAttribute("aria-pressed", String(selectedDate?.getTime() === date.getTime()));
        button.addEventListener("click", () => {
          selectedDate = date;
          calendarSelection.textContent = `Vybraný termín: ${formatDate(date, {
            day: "numeric",
            month: "long",
            year: "numeric"
          })}.`;
          renderCalendar();
        });
      } else {
        button.disabled = true;
        button.tabIndex = -1;
        button.setAttribute("aria-label", `${button.getAttribute("aria-label")}, nedostupný`);
      }

      if (selectedDate?.getTime() === date.getTime()) {
        button.classList.add("is-selected");
      }
    }

    calendarDays.append(button);
  }

  monthButtons.forEach((button) => {
    const step = Number(button.dataset.monthStep);
    const candidate = new Date(year, month + step, 1);
    const earliestMonth = new Date(firstAllowedDate.getFullYear(), firstAllowedDate.getMonth(), 1);
    const latestMonth = new Date(today.getFullYear(), today.getMonth() + 6, 1);
    button.disabled = candidate < earliestMonth || candidate > latestMonth;
  });
}

monthButtons.forEach((button) => {
  button.addEventListener("click", () => {
    shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + Number(button.dataset.monthStep), 1);
    renderCalendar();
  });
});

renderCalendar();

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Otvoriť navigáciu" : "Zavrieť navigáciu");
  mainNav?.classList.toggle("is-open", !isOpen);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Otvoriť navigáciu");
    mainNav.classList.remove("is-open");
  });
});

const searchForm = document.querySelector(".site-search");
const searchInput = document.querySelector("#site-search-input");

searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput?.value.trim().toLocaleLowerCase("sk-SK");

  if (!query) {
    searchForm.classList.toggle("is-open");
    searchInput?.focus();
    return;
  }

  document.querySelectorAll(".search-result").forEach((element) => element.classList.remove("search-result"));
  const match = [...document.querySelectorAll("main h1, main h2, main h3, main p")]
    .find((element) => element.textContent.toLocaleLowerCase("sk-SK").includes(query));

  if (match) {
    match.scrollIntoView({ behavior: "smooth", block: "center" });
    match.classList.add("search-result");
  } else if (searchInput) {
    searchInput.setCustomValidity("Na stránke sa nenašiel zodpovedajúci text.");
    searchInput.reportValidity();
    searchInput.addEventListener("input", () => searchInput.setCustomValidity(""), { once: true });
  }
});

const galleryTrack = document.querySelector(".gallery-track");

document.querySelectorAll("[data-gallery-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const cards = [...galleryTrack.children];

    if (Number(button.dataset.galleryStep) > 0) {
      galleryTrack.append(cards[0]);
    } else {
      galleryTrack.prepend(cards[cards.length - 1]);
    }
  });
});

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}