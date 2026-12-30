'use client';
import { useRef } from 'react';

// The try-it moment: the visitor's pointer becomes the Mac pointer, and the
// readout measures the real input-to-frame time in this browser. Nothing
// animates on its own — every frame is an answer to input, so there is no
// idle loop and nothing for a motion policy to pause. It is a figure, not a
// control: pointer users get the live moment, and the label plus the page
// copy carry the same idea for everyone else.
export default function CursorStage({ name }: { name: string }) {
  const area = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLOutputElement>(null);
  const frame = useRef(0);
  const sinceInput = useRef(0);
  const position = useRef<{ x: number; y: number } | null>(null);

  const clamp = (value: number, max: number) =>
    Math.min(Math.max(value, 0), max);

  const paint = (now: number) => {
    frame.current = 0;
    const spot = position.current;
    const areaEl = area.current;
    const cursorEl = cursor.current;
    const readoutEl = readout.current;
    if (!spot || !areaEl || !cursorEl || !readoutEl) return;
    const rect = areaEl.getBoundingClientRect();
    spot.x = clamp(spot.x, rect.width);
    spot.y = clamp(spot.y, rect.height);
    cursorEl.style.transform = `translate3d(${spot.x}px, ${spot.y}px, 0)`;
    cursorEl.dataset.shown = 'true';
    areaEl.dataset.live = 'true';
    const latency = Math.max(0, Math.round(now - sinceInput.current));
    readoutEl.textContent = `input → frame ${latency} ms`;
  };

  const schedule = () => {
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  const trackPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const areaEl = area.current;
    if (!areaEl) return;
    const rect = areaEl.getBoundingClientRect();
    position.current = {
      x: clamp(event.clientX - rect.left, rect.width),
      y: clamp(event.clientY - rect.top, rect.height),
    };
    sinceInput.current = event.timeStamp;
    schedule();
  };

  return (
    <figure
      className="cursor-stage"
      aria-label={`${name} pointer demo: move inside the frame to drive the Mac pointer`}
    >
      <div
        ref={area}
        className="cursor-stage-area"
        onPointerMove={trackPointer}
      >
        <span ref={cursor} className="mac-cursor" aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="var(--ink)"
            stroke="var(--surface)"
            strokeWidth="1"
          >
            <path d="M5.5 2.5 5.5 18.4 9.9 14.8 12.8 21.4 15.4 20.2 12.6 13.8 18.6 13.4 Z" />
          </svg>
        </span>
        <p className="cursor-hint" aria-hidden="true">
          move inside: your pointer becomes the Mac’s
        </p>
      </div>
      <figcaption aria-hidden="true">
        <span>measured here, right now</span>
        <output ref={readout} className="cursor-readout">
          waiting for input
        </output>
      </figcaption>
    </figure>
  );
}
