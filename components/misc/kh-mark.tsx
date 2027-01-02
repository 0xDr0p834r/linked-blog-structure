import { useEffect, useRef } from "react";

// The 8-bit look's logo: the grey koala wizard, who now and then puffs into his human
// form and back. It draws with the art the shared theme already loads (/kh/parade.js),
// cropped to head and staff; nothing from the kit is copied here.

type Kit = {
  koala: { rows: string[]; pal: Record<string, string> };
  thumb: (outfit?: number) => string;
  px: (rows: string[], pal: Record<string, string>) => string;
};
type Morph = {
  puff: (host: Element, mid: () => void, done: () => void) => void;
};

const crop = (svg: string, box: string) =>
  svg.replace(/viewBox="[^"]*"/, `viewBox="${box}"`);

/** One frame of the logo: koala or human, eyes open or shut, wand bright or dim. */
function frame(kit: Kit, human: boolean, blink: boolean, glint: boolean) {
  if (human) {
    let svg = crop(kit.thumb(), "0 0 24 24");
    if (blink) svg = svg.replaceAll("#1a2a3a", "#f0c39c"); // eyes to skin
    return glint ? svg.replaceAll("#5ef2ff", "#e8feff") : svg;
  }
  const { rows, pal } = kit.koala;
  const art = blink ? rows.map((row) => row.replaceAll("e", "F")) : rows;
  const colours = glint ? { ...pal, c: pal.Q } : pal;
  return crop(kit.px(art, colours), "1 9 24 24");
}

export default function KhMark() {
  const host = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let human = false;

    // The shared art arrives only once the 8-bit look is on, so wait for it.
    const wait = window.setInterval(() => {
      const { KHW: kit, KHM: morph } = window as unknown as {
        KHW?: Kit;
        KHM?: Morph;
      };
      if (!kit || !morph) return;
      window.clearInterval(wait);

      const art = document.createElement("span");
      el.appendChild(art);
      let tick = 0;
      const draw = () => {
        art.innerHTML = frame(kit, human, tick % 9 === 8, tick % 3 === 2);
      };
      draw();
      if (still) return;

      timers.push(
        window.setInterval(() => {
          tick += 1;
          if (!document.hidden && el.offsetParent) draw();
        }, 450)
      );
      const change = (delay: number) => {
        timers.push(
          window.setTimeout(() => {
            if (document.hidden || !el.offsetParent) return change(3000);
            morph.puff(
              el,
              () => {
                human = !human;
                draw();
              },
              () =>
                change(
                  human
                    ? 4000 + Math.random() * 2000
                    : 9000 + Math.random() * 7000
                )
            );
          }, delay)
        );
      };
      change(6000);
    }, 300);

    return () => {
      window.clearInterval(wait);
      for (const t of timers) window.clearTimeout(t);
      el.textContent = "";
    };
  }, []);

  return <span ref={host} className="kh-only kh-mark" aria-hidden="true" />;
}
