// src/cards/music/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type MusicWords = { play: string; pause: string; none: string };

export const contract = CARD_CONTRACT;
export default defineCard("music", Card, {
  en: { play: "Play", pause: "Pause", none: "There is no music to show." },
  he: { play: "ניגון", pause: "השהיה", none: "אין מוזיקה להצגה." },
  es: { play: "Reproducir", pause: "Pausa", none: "No hay música para mostrar." },
}, `
.narrow { max-width: 360px; margin-inline: auto; }
.play { flex: none; display: grid; place-items: center; width: 38px; height: 38px; padding: 0; border: 0; border-radius: 50%; background: var(--sunk); cursor: pointer; }
.play.large { width: 54px; height: 54px; background: var(--action); color: var(--action-ink); }
.play svg { width: 16px; }
.play:focus-visible { outline: none; box-shadow: var(--focus); }
.play:disabled { opacity: 0.35; cursor: default; }
.way { height: 4px; border-radius: 4px; background: var(--sunk); overflow: hidden; }
.way i { display: block; height: 100%; background: var(--action); }
.cover { flex: 0 0 72px; }
.song { padding-block: 8px; }
.grow { flex: 1; min-width: 0; }
a.chip { color: var(--ink); text-decoration: none; text-transform: capitalize; min-height: 32px; }`);
