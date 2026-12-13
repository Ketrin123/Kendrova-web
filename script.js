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
  const orderReview = document.querySelector("[data-order-review]");
  const orderConfirmation = document.querySelector("[data-order-confirmation]");
  const createOrderButton = orderReview?.querySelector("[data-create-order]");
  const editOrderButton = orderReview?.querySelector("[data-edit-order]");
  const closeOrderConfirmation = orderConfirmation?.querySelector("[data-close-order-confirmation]");
  const selectedInspirationFiles = new WeakMap();
  const validatedFields = new WeakMap();
  const touchedFields = new WeakSet();
  let nextCakeNumber = cakeList?.children.length ?? 1;

  const getFieldErrorElement = (field) => {
    const fieldContainer = field.closest(".form-field");
    if (!fieldContainer) return null;

    let error = fieldContainer.querySelector(":scope > .form-field-error");
    if (!error) {
      error = document.createElement("span");
      error.className = "form-field-error";
      error.setAttribute("aria-live", "polite");
      fieldContainer.append(error);
    }
    error.id = `${field.name || "field"}-error`;
    field.setAttribute("aria-describedby", error.id);
    return error;
  };

  const getFieldErrorMessage = (field) => {
    const value = field.value?.trim();

    if (field.disabled) return "";
    if (field.validity.valueMissing) {
      if (field.type === "email") return "Zadajte e-mailovú adresu.";
      if (field.name === "datum") return "Vyberte dátum vyzdvihnutia alebo doručenia.";
      if (field.name === "telefon") return "Zadajte telefónne číslo.";
      if (field.name === "psc") return "Zadajte PSČ.";
      if (field.name === "ulica") return "Zadajte ulicu a číslo domu.";
      if (field.name === "mesto") return "Zadajte mesto.";
      if (field.name?.endsWith("[pocet]")) return "Zadajte počet kusov.";
      if (field.name?.endsWith("[napis]")) return "Zadajte text nápisu na tortu.";
      return "Toto pole je povinné.";
    }
    if (field.validity.typeMismatch) {
      if (field.type === "email") return "Zadajte platný e-mail, napríklad meno@firma.sk.";
    }
    if (field.validity.rangeUnderflow) return "Počet kusov musí byť aspoň 1.";
    if (field.validity.stepMismatch) return "Počet kusov musí byť celé číslo.";
    if (field.validity.tooShort) return "Pole musí obsahovať aspoň 2 znaky.";

    if (field.name === "meno" || field.name === "priezvisko") {
      if (value.length < 2) return "Zadajte aspoň 2 znaky.";
      if (/\d/.test(value)) return "Meno ani priezvisko nesmie obsahovať číslice.";
    }
    if (field.name === "telefon") {
      const digitsOnly = value.replace(/[\s()-]/g, "");
      if (!/^(?:\+421|00421|0)\d{9}$/.test(digitsOnly)) {
        return "Zadajte platné slovenské číslo, napr. +421 912 345 678.";
      }
    }
    if (field.name === "psc" && !/^\d{3}\s?\d{2}$/.test(value)) {
      return "Zadajte PSČ vo formáte 080 01.";
    }
    if (field.name === "datum" && field.min && value < field.min) {
      return "Zvoľte dnešný dátum alebo dátum v budúcnosti.";
    }
    if (field.name?.endsWith("[pocet]") && (!Number.isInteger(Number(value)) || Number(value) < 1)) {
      return "Zadajte celé číslo väčšie alebo rovné 1.";
    }

    return "";
  };

  const validateField = (field, showError = true) => {
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) {
      return true;
    }

    field.setCustomValidity("");
    const container = field.closest(".form-field");
    const error = getFieldErrorElement(field);

    let message = getFieldErrorMessage(field);
    if (!field.disabled && field.name === "telefon" && field.value.trim() && !message) {
      const digitsOnly = field.value.trim().replace(/[\s()-]/g, "");
      if (!/^(?:\+421|00421|0)\d{9}$/.test(digitsOnly)) {
        message = "Zadajte platné slovenské číslo, napr. +421 912 345 678.";
      }
    }

    if (showError && message) {
      field.setCustomValidity(message);
    }

    const isInvalid = showError && Boolean(message);
    container?.classList.toggle("is-invalid", isInvalid);
    field.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    if (error) {
      error.textContent = isInvalid ? message : "";
      error.hidden = !isInvalid;
    }
    return !isInvalid;
  };

  const setupFieldValidation = (field) => {
    if (validatedFields.has(field)) return;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;

    validatedFields.set(field, true);
    field.addEventListener("blur", () => {
      touchedFields.add(field);
      validateField(field, true);
    });
    field.addEventListener("input", () => {
      if (touchedFields.has(field) || field.hasAttribute("aria-invalid") && field.getAttribute("aria-invalid") === "true") {
        validateField(field, true);
      }
    });
    field.addEventListener("change", () => {
      touchedFields.add(field);
      validateField(field, true);
    });
  };

  const setupFormValidation = (root = orderForm) => {
    root.querySelectorAll("input, select, textarea").forEach(setupFieldValidation);
  };

  const validateForm = () => {
    let firstInvalid = null;
    orderForm.querySelectorAll("input, select, textarea").forEach((field) => {
      setupFieldValidation(field);
      touchedFields.add(field);
      if (!validateField(field, true) && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalid.focus({ preventScroll: true });
      return false;
    }
    return true;
  };

  closeOrderConfirmation?.addEventListener("click", () => orderConfirmation.close());
  editOrderButton?.addEventListener("click", () => orderReview.close());
  createOrderButton?.addEventListener("click", () => {
    orderReview.close();
    orderConfirmation?.showModal();
  });

  const updateInspirationFiles = (input, files = Array.from(input.files ?? [])) => {
    selectedInspirationFiles.set(input, files);
    const fileList = input.closest("[data-cake-card]")?.querySelector("[data-inspiration-list]");
    if (!fileList) return;

    fileList.querySelectorAll("[data-preview-url]").forEach((preview) => {
      URL.revokeObjectURL(preview.dataset.previewUrl);
    });
    fileList.replaceChildren();

    files.forEach((file, index) => {
      const item = document.createElement("div");
      item.className = "inspiration-file-item";
      item.setAttribute("role", "listitem");

      const preview = document.createElement("img");
      preview.className = "inspiration-file-preview";
      preview.src = URL.createObjectURL(file);
      preview.dataset.previewUrl = preview.src;
      preview.alt = `Náhľad súboru ${file.name}`;

      const name = document.createElement("span");
      name.className = "inspiration-file-name";
      name.textContent = file.name;

      const removeButton = document.createElement("button");
      removeButton.className = "inspiration-file-remove";
      removeButton.type = "button";
      removeButton.dataset.removeInspiration = String(index);
      removeButton.setAttribute("aria-label", `Odstrániť súbor ${file.name}`);
      removeButton.textContent = "Odstrániť";

      item.append(preview, name, removeButton);
      fileList.append(item);
    });

    const fileName = input.closest(".file-upload")?.querySelector("[data-file-name]");
    if (fileName) {
      fileName.textContent = files.length
        ? "Pridať ďalšie fotografie"
        : "Pridať fotografie pre inšpiráciu";
    }
  };

  const updateDeliveryAddress = () => {
    const deliverySelected = orderForm.querySelector('input[name="prevzatie"]:checked')?.value === "Dovoz na adresu";
    if (!deliveryAddress) return;

    deliveryAddress.hidden = !deliverySelected;
    deliveryAddress.querySelectorAll("input").forEach((input) => {
      input.disabled = !deliverySelected;
      input.required = deliverySelected && ["ulica", "mesto", "psc"].includes(input.name);
    });
    if (deliverySelected) setupFormValidation(deliveryAddress);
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
    if (messageInput) {
      messageInput.disabled = !isEnabled;
      messageInput.required = isEnabled;
      if (isEnabled) setupFieldValidation(messageInput);
    }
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

  const resetOrderForm = () => {
    orderForm.reset();
    orderForm.querySelectorAll("input, select, textarea").forEach((field) => {
      field.setCustomValidity("");
      field.setAttribute("aria-invalid", "false");
      touchedFields.delete(field);
      const container = field.closest(".form-field");
      container?.classList.remove("is-invalid");
      const error = container?.querySelector(":scope > .form-field-error");
      if (error) {
        error.textContent = "";
        error.hidden = true;
      }
    });
    const cakeCards = [...(cakeList?.querySelectorAll("[data-cake-card]") ?? [])];
    cakeCards.slice(1).forEach((card) => {
      card.querySelectorAll("[data-preview-url]").forEach((preview) => {
        URL.revokeObjectURL(preview.dataset.previewUrl);
      });
      card.remove();
    });
    nextCakeNumber = 1;

    cakeList?.querySelectorAll("[data-cake-card]").forEach((card) => {
      const input = card.querySelector("[data-inspiration]");
      if (input instanceof HTMLInputElement) {
        selectedInspirationFiles.delete(input);
        updateInspirationFiles(input, []);
      }
      updateTieredOptions(card);
      updateCakeMessageField(card);
    });
    updateDeliveryAddress();
  };

  orderConfirmation?.addEventListener("close", resetOrderForm);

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
      const previousFiles = selectedInspirationFiles.get(target) ?? [];
      const selectedFiles = Array.from(target.files ?? []);
      const mergedFiles = new Map(
        [...previousFiles, ...selectedFiles].map((file) => [
          JSON.stringify([file.name, file.size, file.lastModified]),
          file
        ])
      );
      const transfer = new DataTransfer();
      mergedFiles.forEach((file) => transfer.items.add(file));
      target.files = transfer.files;
      updateInspirationFiles(target, Array.from(transfer.files));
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

    const removeInspiration = target.closest("[data-remove-inspiration]");
    if (removeInspiration) {
      const card = removeInspiration.closest("[data-cake-card]");
      const input = card?.querySelector("[data-inspiration]");
      if (input instanceof HTMLInputElement) {
        const removedIndex = Number(removeInspiration.dataset.removeInspiration);
        const remainingFiles = Array.from(input.files ?? []).filter((_, index) => index !== removedIndex);
        const transfer = new DataTransfer();
        remainingFiles.forEach((file) => transfer.items.add(file));
        input.files = transfer.files;
        updateInspirationFiles(input);
      }
      return;
    }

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
      const card = removeButton.closest("[data-cake-card]");
      card?.querySelectorAll("[data-preview-url]").forEach((preview) => {
        URL.revokeObjectURL(preview.dataset.previewUrl);
      });
      card?.remove();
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
      if (fileName) fileName.textContent = "Pridať fotografie pre inšpiráciu";
      newCard.querySelector("[data-inspiration-list]")?.replaceChildren();
      updateTieredOptions(newCard);
      updateCakeMessageField(newCard);
      setupFormValidation(newCard);
      cakeList.append(newCard);
      newCard.querySelector("[data-cake-heading]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    orderReview?.showModal();
  });

  orderForm.querySelectorAll("[data-cake-card]").forEach((card) => {
    updateTieredOptions(card);
    updateCakeMessageField(card);
  });
  setupFormValidation();
  updateDeliveryAddress();
  updateDateMinimum();
}
