const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}
const track = document.querySelector("#fleet-track");
const cards = track
    ? Array.from(track.querySelectorAll(".fleet-card"))
    : [];
const dots = Array.from(document.querySelectorAll(".fleet-dots i"));
let activeFleetIndex = 0;
function updateDots() {
    if (!track || cards.length === 0 || dots.length === 0)
        return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            activeFleetIndex = index;
        }
    });
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === activeFleetIndex);
    });
}
function moveFleetForward() {
    if (!track || cards.length < 2 || !window.matchMedia("(max-width: 680px)").matches)
        return;
    const nextIndex = (activeFleetIndex + 1) % cards.length;
    const currentCard = cards[activeFleetIndex];
    const nextCard = cards[nextIndex];
    if (!currentCard || !nextCard)
        return;
    if (nextIndex === 0) {
        track.scrollTo({
            left: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
        return;
    }
    const step = nextCard.offsetLeft - currentCard.offsetLeft;
    track.scrollBy({
        left: step,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}
track?.addEventListener("scroll", () => window.requestAnimationFrame(updateDots), { passive: true });
window.addEventListener("resize", updateDots);
updateDots();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (track && cards.length > 1 && !reducedMotion.matches) {
    window.setInterval(() => {
        if (document.visibilityState === "visible")
            moveFleetForward();
    }, 3000);
}
export {};
