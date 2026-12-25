// src/cards/confirmation/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type ConfirmationWords = { title: string; total: string; receipt: string };

export const contract = CARD_CONTRACT;
export default defineCard("confirmation", Card, {
  en: { title: "All set", total: "Total", receipt: "Open the receipt" },
  he: { title: "הכול מוכן", total: "סך הכול", receipt: "פתיחת הקבלה" },
  es: { title: "Todo listo", total: "Total", receipt: "Abrir el recibo" },
}, `
.narrow { max-width: 360px; margin-inline: auto; }
.mark { width: 44px; color: var(--accent-text, #067e35); }
.mark path { stroke-dasharray: 26; animation: draw 500ms 200ms var(--ease) backwards; }
@keyframes draw { from { stroke-dashoffset: 26; } }`);
