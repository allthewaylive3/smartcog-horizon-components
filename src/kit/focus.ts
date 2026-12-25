// src/kit/focus.ts
// Things side by side: the one being spoken of steps forward and comes into sight.
import type { Attachment } from "svelte/attachments";

export const getStep = (id: string, focus: string | null, ids: readonly string[]): string => (focus === null || !ids.includes(focus) ? "" : focus === id ? "ahead" : "behind");

// Slides a row so that a thing stands in its middle. The page itself never scrolls.
export function bringIntoSight(isAhead: boolean): Attachment<HTMLElement> {
  return (element) => {
    const row = element.parentElement;
    if (!isAhead || row === null || row.scrollWidth <= row.clientWidth) return;
    const move = element.getBoundingClientRect().left + element.offsetWidth / 2 - (row.getBoundingClientRect().left + row.clientWidth / 2);
    row.scrollBy({ left: move, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
}
