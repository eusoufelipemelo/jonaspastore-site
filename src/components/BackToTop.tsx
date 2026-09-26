"use client";

/** Seta de voltar ao topo do rodapé original (a mesma seta prata). */
export function BackToTop() {
  function toTop() {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Voltar ao topo"
      className="absolute bottom-6 right-4 grid size-11 place-items-center rounded-full border border-white/10 transition-colors hover:border-white/40 sm:right-6"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 10.8L7.4 15.4L6 14L12 8L18 14L16.6 15.4L12 10.8Z" fill="url(#seta-prata)" />
        <defs>
          <linearGradient id="seta-prata" x1="6" y1="11.7" x2="18" y2="11.7" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C5C5C5" />
            <stop offset="0.8" stopColor="#F1F1F1" />
          </linearGradient>
        </defs>
      </svg>
    </button>
  );
}
