const supportWidget = document.querySelector(".support-footer");
const supportToggle = document.querySelector(".support-launcher");
const supportClose = document.querySelector(".support-close");
const supportPanel = document.querySelector("#support-panel");
function setSupportOpen(isOpen) {
    if (!supportWidget || !supportToggle || !supportPanel)
        return;
    supportWidget.classList.toggle("is-open", isOpen);
    supportToggle.setAttribute("aria-expanded", String(isOpen));
    supportPanel.setAttribute("aria-hidden", String(!isOpen));
    supportToggle.setAttribute("aria-label", isOpen ? "Tutup customer service" : "Buka customer service");
}
supportToggle?.addEventListener("click", () => {
    setSupportOpen(supportToggle.getAttribute("aria-expanded") !== "true");
});
supportClose?.addEventListener("click", () => setSupportOpen(false));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
        setSupportOpen(false);
});
export {};
