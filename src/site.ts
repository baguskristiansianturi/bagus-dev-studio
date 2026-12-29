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
const dots: HTMLElement[] = Array.from(document.querySelectorAll<HTMLElement>(".fleet-dots i"));
let activeFleetIndex = 0;

function nearestCardToStart(): number {
  if (!track || cards.length === 0) return 0;
  const start = track.getBoundingClientRect().left + 12;
  let nearest = 0;
  let distance = Number.POSITIVE_INFINITY;
  cards.forEach((card, index) => {
    const current = Math.abs(card.getBoundingClientRect().left - start);
    if (current < distance) {
      distance = current;
      nearest = index;
    }
  });
  return nearest;
}

function updateDots(): void {
  if (!track || cards.length === 0) return;
  activeFleetIndex = nearestCardToStart();
  dots.forEach((dot, index) => dot.classList.toggle("active", index === activeFleetIndex));
}

function moveFleetForward(): void {
  if (!track || cards.length < 2) return;
  const nextCard = cards[activeFleetIndex + 1];
  const maxScroll = track.scrollWidth - track.clientWidth;
  const target = nextCard ? nextCard.offsetLeft - cards[0]!.offsetLeft : maxScroll + 1;
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  if (track.scrollLeft >= maxScroll - 4 && target >= maxScroll - 4) {
    track.scrollTo({ left: 0, behavior });
    return;
  }
  track.scrollTo({ left: Math.min(target, maxScroll), behavior });
}

track?.addEventListener("scroll", () => window.requestAnimationFrame(updateDots), { passive: true });
window.addEventListener("resize", updateDots);
updateDots();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (track && cards.length > 1 && !reducedMotion.matches) {
  window.setInterval(() => {
    if (document.visibilityState === "visible") moveFleetForward();
  }, 3000);
}

export {};
