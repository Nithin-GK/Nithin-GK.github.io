(() => {
  "use strict";
  document.querySelectorAll("[data-image-comparison]").forEach((comparison) => {
    const range = comparison.querySelector('input[type="range"]');
    range?.addEventListener("input", () => {
      comparison.style.setProperty("--compare-position", range.value + "%");
      comparison.querySelector(".case-comparison-before").style.clipPath = "inset(0 " + (100 - Number(range.value)) + "% 0 0)";
      range.setAttribute("aria-valuetext", range.value + "% original, " + (100 - Number(range.value)) + "% edited");
    });
  });
  const filters = [...document.querySelectorAll("[data-project-filter]")];
  const cards = [...document.querySelectorAll("#papers [data-project-card]")];
  const status = document.querySelector("[data-filter-status]");
  const filterGroup = document.querySelector("[data-project-filters]");
  if (filterGroup) filterGroup.hidden = false;
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      const theme = button.dataset.projectFilter;
      let count = 0;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      cards.forEach((card) => {
        card.hidden = theme !== "all" && card.dataset.theme !== theme;
        if (!card.hidden) count++;
      });
      if (status) status.textContent = count + " paper" + (count === 1 ? "" : "s");
    })
  );
  const dialog = document.querySelector("[data-figure-dialog]");
  const dialogImage = document.querySelector("[data-dialog-image]");
  const dialogCaption = document.querySelector("[data-dialog-caption]");
  let lastExpandedLink;
  document.querySelector("[data-close-figure]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("close", () => lastExpandedLink?.focus());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  document.querySelectorAll("[data-expand-figure]").forEach((link) => {
    if (typeof dialog?.showModal !== "function" || !dialogImage || !dialogCaption) return;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const image = link.querySelector("[data-case-image]");
      if (!image) return;
      const figure = link.closest("figure");
      dialogImage.src = link.href;
      dialogImage.alt = image.alt;
      dialogCaption.textContent = figure?.querySelector("figcaption")?.textContent.trim() || image.alt;
      lastExpandedLink = link;
      dialog.showModal();
      event.preventDefault();
    });
  });

  document.querySelectorAll("[data-table-scroll]").forEach((viewport, index) => {
    const hint = viewport.parentElement.querySelector("[data-table-hint]");
    const table = viewport.querySelector("table");
    if (!hint || !table) return;
    hint.id = "case-table-hint-" + index;

    function updateScrollHint() {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const moreColumns = maxScroll - viewport.scrollLeft > 1;
      hint.hidden = !moreColumns;
      if (moreColumns) viewport.setAttribute("aria-describedby", hint.id);
      else viewport.removeAttribute("aria-describedby");
      if (maxScroll > 1) viewport.setAttribute("tabindex", "0");
      else viewport.removeAttribute("tabindex");
    }

    updateScrollHint();
    viewport.addEventListener("scroll", updateScrollHint, { passive: true });
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(updateScrollHint);
      observer.observe(viewport);
      observer.observe(table);
    } else {
      window.addEventListener("resize", updateScrollHint);
    }
  });

  const crowd = document.querySelector("[data-crowd-explorer]");
  if (crowd) {
    const data = { 1: ["74.59", "210 ms"], 2: ["71.94", "430 ms"], 4: ["68.95", "770 ms"], 8: ["66.97", "1,360 ms"] };
    const buttons = [...crowd.querySelectorAll("[data-hypotheses]")];
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        const values = data[button.dataset.hypotheses];
        if (!values) return;
        buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        crowd.querySelector("[data-crowd-mae]").textContent = values[0];
        crowd.querySelector("[data-crowd-time]").textContent = values[1];
      })
    );
  }
})();
