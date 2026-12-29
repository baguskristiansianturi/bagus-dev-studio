type MaybeElement<T extends Element> = T | null;

const supportWidget: MaybeElement<HTMLElement> = document.querySelector(".support-footer");
const supportToggle: MaybeElement<HTMLButtonElement> = document.querySelector(".support-launcher");
const supportClose: MaybeElement<HTMLButtonElement> = document.querySelector(".support-close");
const supportPanel: MaybeElement<HTMLElement> = document.querySelector("#support-panel");

function setSupportOpen(isOpen: boolean): void {
  if (!supportWidget || !supportToggle || !supportPanel) return;
  supportWidget.classList.toggle("is-open", isOpen);
  supportToggle.setAttribute("aria-expanded", String(isOpen));
  supportPanel.setAttribute("aria-hidden", String(!isOpen));
  supportToggle.setAttribute("aria-label", isOpen ? "Tutup customer service" : "Buka customer service");
}

supportToggle?.addEventListener("click", () => {
  setSupportOpen(supportToggle.getAttribute("aria-expanded") !== "true");
});
supportClose?.addEventListener("click", () => setSupportOpen(false));
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") setSupportOpen(false);
});

export {};
