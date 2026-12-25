// src/cards/tours/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type ToursWords = { none: string; few: string; soldOut: string; tickets: string; add: string };

export const contract = CARD_CONTRACT;
export default defineCard("tours", Card, {
  en: { none: "No shows are announced right now.", few: "Few left", soldOut: "Sold out", tickets: "Tickets", add: "Add" },
  he: { none: "אין כרגע הופעות מתוכננות.", few: "נותרו כרטיסים אחרונים", soldOut: "אזל", tickets: "כרטיסים", add: "הוספה" },
  es: { none: "Ahora mismo no hay conciertos anunciados.", few: "Últimas entradas", soldOut: "Agotado", tickets: "Entradas", add: "Añadir" },
}, `
.narrow { max-width: 460px; margin-inline: auto; }
.date { flex: 0 0 52px; display: grid; justify-items: center; padding: 6px 0; border-radius: 12px; background: var(--sunk); line-height: 1.15; }
.date b { font-size: 20px; font-weight: 500; }
.date small { font-size: 12px; color: var(--muted); }
.grow { flex: 1; }
.strong { color: var(--ink); font-weight: 500; }
.item { transition: opacity 300ms var(--ease); }
.behind { opacity: 0.4; }`);
