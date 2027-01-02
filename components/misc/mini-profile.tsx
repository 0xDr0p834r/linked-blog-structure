import { useEffect, useRef } from "react";

// The small profile card above Popular Posts (8-bit look only). The shared theme
// script (/kh/hero.js) draws into #khHero once per visit, so the card is a single
// element that moves into each page's slot instead of being rendered again.

export function MiniProfileSlot() {
  return <div className="kh-only kh-me" data-kh-slot="" />;
}

function createCard() {
  const card = document.createElement("div");
  card.className = "kh";
  card.id = "khHero";
  card.dataset.site = "blog";
  card.innerHTML = '<div class="kh-col"><div id="khTop"></div></div>';
  return card;
}

/** Keeps the card in the current page's slot; returns a hidden spot for pages without one. */
export function useMiniProfile(path: string) {
  const park = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null as unknown as HTMLDivElement);

  useEffect(() => {
    if (!card.current) card.current = createCard();
    const slot = document.querySelector("[data-kh-slot]") ?? park.current;
    if (slot && card.current.parentNode !== slot)
      slot.appendChild(card.current);
  }, [path]);

  return park;
}
