"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Ton'y Ai's real mascot: the white star with two eyes on purple, same drawing as in the app and on tonyads.app.
 * Do not redraw, recolour or stretch it.
 *
 * shape  circle | app (rounded square) | star (no background, only on purple or dark)
 * live   he looks at the cursor and hops when tapped. Blinking is CSS and always on.
 * All movement stops when the visitor asks for less motion.
 */
type Props = { shape?: "circle" | "app" | "star"; live?: boolean; className?: string; label?: string };

const STAR = "M252.6 23.9C247.8 24.0 242.4 28.8 237.9 32.4C233.4 36.1 229.4 41.1 225.4 45.6C221.4 50.1 217.8 54.8 213.9 59.3C210.0 63.9 206.3 68.6 202.2 73.0C198.1 77.4 194.0 82.2 189.4 85.8C184.8 89.4 179.9 92.9 174.5 94.4C169.1 95.9 162.9 95.4 157.2 94.9C151.5 94.3 145.9 92.4 140.3 91.0C134.7 89.7 129.2 87.4 123.6 86.8C117.9 86.1 110.6 84.8 106.4 87.2C102.2 89.6 99.8 95.8 98.6 101.1C97.5 106.4 99.0 113.0 99.5 118.9C100.0 124.8 101.1 130.6 101.7 136.5C102.4 142.3 103.4 148.2 103.6 154.1C103.9 160.1 104.3 166.6 103.1 172.2C102.0 177.9 100.1 183.4 96.9 188.1C93.7 192.8 88.5 196.7 84.0 200.3C79.4 204.0 74.4 207.0 69.6 210.2C64.7 213.3 59.8 216.2 54.8 219.2C49.9 222.2 44.9 225.0 40.1 228.2C35.2 231.3 29.6 234.1 25.7 238.1C21.9 242.2 16.8 247.7 16.9 252.3C17.0 256.9 22.4 262.1 26.4 265.9C30.4 269.8 36.0 272.4 41.0 275.4C45.9 278.4 51.0 280.9 56.0 283.7C61.0 286.6 66.1 289.1 70.9 292.3C75.7 295.6 81.6 298.8 84.6 303.3C87.6 307.7 89.4 313.8 89.0 319.0C88.6 324.2 84.8 329.5 82.0 334.5C79.3 339.5 75.7 344.2 72.5 349.1C69.3 353.9 65.1 358.5 62.8 363.5C60.5 368.6 57.2 375.3 58.7 379.4C60.2 383.5 66.7 386.5 71.7 388.4C76.8 390.3 83.3 390.3 89.2 390.8C95.1 391.4 101.2 391.5 107.2 391.9C113.2 392.4 119.2 392.7 125.0 393.5C130.8 394.4 136.7 395.1 142.1 397.0C147.4 398.9 153.1 401.3 157.1 405.1C161.0 408.9 163.4 414.7 165.5 420.0C167.7 425.2 168.8 431.0 170.1 436.6C171.4 442.2 172.4 447.9 173.6 453.6C174.8 459.2 175.5 465.2 177.4 470.5C179.3 475.8 181.1 482.6 185.0 485.3C188.9 488.1 195.6 488.0 200.7 486.8C205.8 485.6 210.8 481.4 215.7 478.3C220.6 475.2 225.2 471.4 229.9 468.1C234.7 464.7 239.4 461.2 244.3 458.2C249.2 455.1 254.0 451.9 259.3 449.9C264.6 447.8 270.4 446.0 276.1 445.8C281.8 445.6 287.8 447.1 293.3 448.7C298.8 450.2 303.9 452.8 309.1 455.1C314.3 457.4 319.4 459.9 324.5 462.4C329.6 465.0 334.6 467.8 339.8 470.2C344.9 472.6 350.0 475.5 355.4 477.1C360.8 478.7 368.0 481.4 372.1 479.6C376.2 477.7 379.0 471.4 380.2 466.2C381.4 461.0 379.9 454.2 379.4 448.2C378.9 442.3 377.7 436.6 377.0 430.7C376.4 424.9 375.5 418.8 375.5 412.9C375.4 407.0 374.8 400.3 376.8 395.3C378.9 390.2 383.0 385.4 387.6 382.7C392.2 380.1 398.8 380.0 404.7 379.4C410.6 378.7 416.8 378.8 422.9 378.8C428.9 378.8 435.1 379.3 441.1 379.3C447.2 379.3 453.5 379.8 459.2 379.0C464.9 378.1 472.3 377.5 475.3 374.1C478.3 370.7 478.1 363.8 477.2 358.7C476.2 353.5 472.5 348.3 469.8 343.3C467.0 338.3 463.7 333.5 460.7 328.6C457.6 323.7 454.5 318.8 451.6 313.8C448.7 308.9 445.6 304.0 443.3 298.8C440.9 293.6 437.9 288.2 437.4 282.8C436.9 277.4 437.9 271.3 440.4 266.4C442.8 261.5 447.9 257.3 452.2 253.3C456.5 249.3 461.4 245.8 466.1 242.3C470.8 238.8 475.9 235.9 480.4 232.1C484.9 228.3 491.3 224.2 493.1 219.7C494.8 215.1 493.7 208.7 490.9 204.7C488.1 200.8 481.3 198.4 476.3 195.8C471.2 193.2 465.8 191.4 460.5 189.3C455.2 187.2 449.8 185.3 444.5 183.2C439.2 181.1 433.9 179.1 428.8 176.7C423.6 174.3 418.1 172.1 413.5 168.8C408.9 165.4 403.6 161.4 401.1 156.6C398.6 151.7 398.5 145.2 398.6 139.5C398.8 133.9 400.7 128.1 402.1 122.5C403.5 116.9 405.5 111.6 407.0 106.1C408.5 100.5 410.8 94.9 411.2 89.3C411.6 83.8 412.4 76.3 409.4 72.8C406.5 69.4 399.0 68.9 393.5 68.8C388.0 68.6 382.0 70.6 376.4 71.9C370.7 73.1 365.2 74.7 359.7 76.1C354.1 77.6 348.6 79.2 343.0 80.5C337.4 81.9 331.8 83.4 326.0 84.1C320.2 84.7 313.6 85.8 308.1 84.5C302.7 83.1 297.4 79.7 293.3 75.9C289.2 72.1 286.4 66.5 283.4 61.6C280.4 56.7 278.2 51.4 275.4 46.4C272.7 41.4 270.6 35.3 266.8 31.5C263.0 27.8 257.4 23.7 252.6 23.9Z";
const EYES = [
  { x: 209.7, y: 261, r: 167 },
  { x: 286, y: 250.2, r: 176.9 },
];
const REACH = 24;

export default function TonyMascot({ shape = "circle", live = false, className = "", label }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const scale = shape === "star" ? 1 : shape === "app" ? 0.8 : 0.76;
  const at = (v: number) => 256 + (v - 256) * scale;

  useEffect(() => {
    const el = svg.current;
    const look = eyes.current;
    if (!live || !el || !look || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2);
        const dy = e.clientY - (b.top + b.height / 2);
        const far = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, far / 260) * REACH * scale;
        look.style.transform = `translate(${((dx / far) * pull).toFixed(1)}px, ${((dy / far) * pull).toFixed(1)}px)`;
      });
    };
    const hop = () => el.animate(
      [{ transform: "none" }, { transform: "translateY(4%) scale(1.08, .9)" }, { transform: "translateY(-16%) scale(.95, 1.06)" }, { transform: "translateY(0) scale(1.05, .95)" }, { transform: "none" }],
      { duration: 620, easing: "ease-out" },
    );
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", hop);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", hop); };
  }, [live, scale]);

  return (
    <svg ref={svg} className={`tony ${live ? "tony--live " : ""}${className}`} viewBox="0 0 512 512" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1="102" y1="0" x2="358" y2="512"><stop stopColor="#5a2ee8" /><stop offset="1" stopColor="#b98bff" /></linearGradient>
        <linearGradient id={`${id}s`} x1=".2" y1="0" x2=".6" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#e4d9f8" /></linearGradient>
      </defs>
      {shape === "circle" && <circle cx="256" cy="256" r="256" fill={`url(#${id}b)`} />}
      {shape === "app" && <rect width="512" height="512" rx="116" fill={`url(#${id}b)`} />}
      <g className="tony-star">
        <path fill={`url(#${id}s)`} transform={`translate(256 256) scale(${scale}) translate(-256 -256)`} d={STAR} />
        <g ref={eyes} className="tony-look">
          {EYES.map((e) => (
            <g key={e.x} transform={`translate(${at(e.x)} ${at(e.y)}) rotate(${e.r - 180})`}>
              <ellipse className="tony-eye" rx={26.6 * scale} ry={36.8 * scale} fill="#7f50f0" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
