type MaybeElement<T extends Element> = T | null;

const menuButton: MaybeElement<HTMLButtonElement> = document.querySelector(".menu-toggle");
const nav: MaybeElement<HTMLElement> = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const track: MaybeElement<HTMLElement> = document.querySelector("#fleet-track");
const cards: HTMLElement[] = track
  ? Array.from(track.querySelectorAll<HTMLElement>(".fleet-card"))
  : [];
const previousButton: MaybeElement<HTMLButtonElement> = document.querySelector("[data-fleet-prev]");
const nextButton: MaybeElement<HTMLButtonElement> = document.querySelector("[data-fleet-next]");
const dots: HTMLElement[] = Array.from(document.querySelectorAll<HTMLElement>(".fleet-dots i"));

function updateDots(): void {
  if (!track || cards.length === 0 || dots.length === 0) return;

  const center = track.scrollLeft + track.clientWidth / 2;
  let activeIndex = 0;
  let nearestDistance = Number.POSITIVE_INFINITY;

  cards.forEach((card, index) => {
    const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      activeIndex = index;
    }
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === activeIndex);
  });
}

function moveFleet(direction: -1 | 1): void {
  if (!track || cards.length === 0) return;

  const isMobile = window.matchMedia("(max-width: 680px)").matches;
  const firstCard = cards[0];
  if (!firstCard) return;

  const gap = isMobile
    ? Number.parseFloat(window.getComputedStyle(track).gap) || 12
    : 15;
  const step = firstCard.getBoundingClientRect().width + gap;

  track.scrollBy({
    left: direction * step,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}

previousButton?.addEventListener("click", () => moveFleet(-1));
nextButton?.addEventListener("click", () => moveFleet(1));
track?.addEventListener("scroll", () => window.requestAnimationFrame(updateDots), { passive: true });
window.addEventListener("resize", updateDots);
updateDots();

const supportWidget: MaybeElement<HTMLElement> = document.querySelector(".support-widget");
const supportToggle: MaybeElement<HTMLButtonElement> = document.querySelector(".support-launcher");
const supportClose: MaybeElement<HTMLButtonElement> = document.querySelector(".support-close");
const supportPanel: MaybeElement<HTMLElement> = document.querySelector("#support-panel");

function setSupportOpen(isOpen: boolean): void {
  if (!supportWidget || !supportToggle || !supportPanel) return;
  supportWidget.classList.toggle("is-open", isOpen);
  supportToggle.setAttribute("aria-expanded", String(isOpen));
  supportPanel.setAttribute("aria-hidden", String(!isOpen));
  supportToggle.setAttribute(
    "aria-label",
    isOpen ? "Tutup customer service" : "Buka customer service",
  );
}

supportToggle?.addEventListener("click", () => {
  const isOpen = supportToggle.getAttribute("aria-expanded") === "true";
  setSupportOpen(!isOpen);
});
supportClose?.addEventListener("click", () => setSupportOpen(false));
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") setSupportOpen(false);
});

export {};
