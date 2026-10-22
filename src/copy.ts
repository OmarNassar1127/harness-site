// Copy email button (phones without a mail app). Used by the home page and /check/.
const status = document.querySelector<HTMLElement>("[data-copy-status]");
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
  const label = button.querySelector("span");
  const original = label?.textContent ?? "";
  button.addEventListener("click", async () => {
    const value = button.dataset.copy ?? "";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    if (label) label.textContent = button.dataset.copied ?? original;
    if (status) status.textContent = `${button.dataset.copied}: ${value}`;
    window.setTimeout(() => {
      if (label) label.textContent = original;
    }, 2200);
  });
});
