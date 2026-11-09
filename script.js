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
    if (!galleryTrack || galleryTrack.children.length < 2) {
      return;
    }

    const cards = [...galleryTrack.children];
    if (Number(button.dataset.galleryStep) > 0) {
      galleryTrack.append(cards[0]);
    } else {
      galleryTrack.prepend(cards[cards.length - 1]);
    }
  });
});
