// src/cards/reviews/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type ReviewsWords = { stars: string; total: string; all: string };

export const contract = CARD_CONTRACT;
export default defineCard("reviews", Card, {
  en: { stars: "{score} out of 5", total: "{count} reviews", all: "Read them all" },
  he: { stars: "{score} מתוך 5", total: "{count} ביקורות", all: "לכל הביקורות" },
  es: { stars: "{score} de 5", total: "{count} opiniones", all: "Leerlas todas" },
}, `
.stars { position: relative; align-self: flex-start; color: var(--rule-strong); font-size: 16px; letter-spacing: 1px; line-height: 1.2; white-space: nowrap; }
.stars i { position: absolute; inset-block: 0; inset-inline-start: 0; overflow: hidden; color: #b7791f; font-style: normal; }
.spread { display: flex; flex-direction: column; gap: 6px; }
.spread li { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--faint); }
.spread b { flex: 1; height: 6px; border-radius: 6px; background: var(--sunk); overflow: hidden; }
.spread i { display: block; height: 100%; border-radius: 6px; background: var(--ink); }
.words { display: -webkit-box; -webkit-line-clamp: 7; -webkit-box-orient: vertical; overflow: hidden; }
.reply { padding-inline-start: 12px; border-inline-start: 2px solid var(--rule-strong); display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }`);
