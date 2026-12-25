// src/cards/videos/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type VideosWords = { play: string; open: string; back: string; none: string };

export const contract = CARD_CONTRACT;
export default defineCard("videos", Card, {
  en: { play: "Play", open: "Open", back: "All photos", none: "There is nothing to show." },
  he: { play: "ניגון", open: "פתיחה", back: "לכל התמונות", none: "אין מה להציג." },
  es: { play: "Reproducir", open: "Abrir", back: "Todas las fotos", none: "No hay nada que mostrar." },
}, `
.panel.wide { max-width: 560px; margin-inline: auto; }
.cover { position: relative; display: block; }
.mark { position: absolute; inset: 0; margin: auto; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: rgba(255, 255, 255, 0.94); color: var(--ink); }
.mark svg { width: 20px; }
iframe.photo { border: 0; }
.photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 8px; max-height: 380px; overflow-y: auto; }`);
