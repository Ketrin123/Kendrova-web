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

const orderForm = document.querySelector("[data-order-form]");

if (orderForm) {
  const deliveryAddress = orderForm.querySelector("[data-delivery-address]");
  const cakeList = orderForm.querySelector("[data-cake-list]");
  const orderStatus = orderForm.querySelector("[data-order-status]");
  let nextCakeNumber = cakeList?.children.length ?? 1;

  const updateDeliveryAddress = () => {
    const deliverySelected = orderForm.querySelector('input[name="prevzatie"]:checked')?.value === "Dovoz na adresu";
    if (!deliveryAddress) return;

    deliveryAddress.hidden = !deliverySelected;
    deliveryAddress.querySelectorAll("input").forEach((input) => {
      input.disabled = !deliverySelected;
      input.required = deliverySelected && ["ulica", "mesto", "psc"].includes(input.name);
    });
  };

  const updateTieredOptions = (card) => {
    const sizeSelect = card.querySelector("[data-cake-size]");
    const tieredOptions = card.querySelector("[data-tiered-options]");
    if (!tieredOptions) return;

    const isTiered = sizeSelect?.value === "Veľká / Poschodová";
    tieredOptions.hidden = !isTiered;
    tieredOptions.querySelectorAll("select").forEach((select) => {
      select.disabled = !isTiered;
    });
  };

  const updateCakeMessageField = (card) => {
    const messageToggle = card.querySelector("[data-cake-message-toggle]");
    const messageField = card.querySelector("[data-cake-message-field]");
    const messageInput = messageField?.querySelector("input");
    const isEnabled = messageToggle instanceof HTMLInputElement && messageToggle.checked;

    if (messageField) messageField.hidden = !isEnabled;
    if (messageInput) messageInput.disabled = !isEnabled;
  };

  const updateDateMinimum = () => {
    const dateInput = orderForm.querySelector('input[name="datum"]');
    if (!dateInput) return;

    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    dateInput.min = localDate;
  };

  orderForm.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;

    if (target.name === "prevzatie") {
      updateDeliveryAddress();
    }

    const cakeCard = target.closest("[data-cake-card]");
    if (cakeCard && target.matches("[data-cake-size]")) {
      updateTieredOptions(cakeCard);
    }
    if (cakeCard && target.matches("[data-cake-message-toggle]")) {
      updateCakeMessageField(cakeCard);
    }

    if (target.matches("[data-inspiration]")) {
      const fileName = target.files?.[0]?.name;
      const label = target.closest(".file-upload")?.querySelector("[data-file-name]");
      if (label) {
        label.textContent = fileName || "Pridať vlastnú fotografiu pre inšpiráciu";
      }
    }
  });

  orderForm.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== "number") return;
    if (target.name.endsWith("[pocet]") && target.value !== "" && Number(target.value) < 1) {
      target.value = "1";
    }
  });

  orderForm.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const quantityButton = target.closest("[data-quantity-step]");
    if (quantityButton) {
      const quantityInput = quantityButton.closest(".quantity-control")?.querySelector('input[type="number"]');
      if (quantityInput) {
        const quantity = Number(quantityInput.value) || 0;
        quantityInput.value = String(Math.max(1, quantity + Number(quantityButton.dataset.quantityStep)));
        quantityInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
      return;
    }

    const removeButton = target.closest("[data-remove-cake]");
    if (removeButton) {
      removeButton.closest("[data-cake-card]")?.remove();
      return;
    }

    if (target.closest("[data-add-cake]") && cakeList) {
      const firstCard = cakeList.querySelector("[data-cake-card]");
      if (!firstCard) return;

      const newCard = firstCard.cloneNode(true);
      const cakeNumber = nextCakeNumber + 1;
      nextCakeNumber = cakeNumber;

      newCard.querySelector("[data-cake-heading]").textContent = `3. Navrhnite si tortu ${cakeNumber}`;
      const removeButton = newCard.querySelector("[data-remove-cake]");
      if (removeButton) removeButton.hidden = false;
      newCard.querySelectorAll("[name]").forEach((field) => {
        field.name = field.name.replace(/cakes\[0\]/g, `cakes[${cakeNumber - 1}]`);
        if (field instanceof HTMLInputElement) {
          if (field.type === "checkbox") field.checked = false;
          if (field.type === "file") field.value = "";
          if (field.type === "number") field.value = "1";
          if (field.type === "text") field.value = "";
        }
        if (field instanceof HTMLTextAreaElement) field.value = "";
        if (field instanceof HTMLSelectElement) field.selectedIndex = 0;
      });
      const fileName = newCard.querySelector("[data-file-name]");
      if (fileName) fileName.textContent = "Pridať vlastnú fotografiu pre inšpiráciu";
      updateTieredOptions(newCard);
      updateCakeMessageField(newCard);
      cakeList.append(newCard);
      newCard.querySelector("[data-cake-heading]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const readableNames = {
      meno: "Krstné meno",
      priezvisko: "Priezvisko",
      email: "E-mail",
      telefon: "Telefón",
      datum: "Dátum",
      prevzatie: "Spôsob prevzatia",
      ulica: "Ulica a číslo domu",
      mesto: "Mesto",
      psc: "PSČ",
      "poznamka-dovoz": "Poznámka pre kuriéra"
    };
    const lines = [...new FormData(orderForm)].flatMap(([name, value]) => {
      if (value instanceof File) {
        return value.name ? [`Fotografia inšpirácie: ${value.name} (priložte ju k e-mailu)`] : [];
      }
      if (!value) return [];

      const cakeField = name.match(/^cakes\[(\d+)\]\[(.+?)\](?:\[\])?$/);
      const label = readableNames[name] || (cakeField
        ? `Torta ${Number(cakeField[1]) + 1} – ${cakeField[2].replaceAll("-", " ")}`
        : name);
      return [`${label}: ${value}`];
    });

    if (orderStatus) {
      orderStatus.textContent = "Otvorí sa e-mailová aplikácia s pripravenou objednávkou. Skontrolujte údaje a e-mail odošlite; vybranú fotografiu priložte k správe.";
    }

    const subject = encodeURIComponent("Objednávka torty na mieru");
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:info@mnamtorty.sk?subject=${subject}&body=${body}`;
  });

  orderForm.querySelectorAll("[data-cake-card]").forEach((card) => {
    updateTieredOptions(card);
    updateCakeMessageField(card);
  });
  updateDeliveryAddress();
  updateDateMinimum();
}
