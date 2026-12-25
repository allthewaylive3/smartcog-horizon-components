// src/cards/cart/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import { SUMS_WORDS } from "../../kit/sumsWords";
import type { SumsWords } from "../../kit/sumsWords";
import Card from "./Card.svelte";

export type CartWords = { title: string; empty: string; less: string; more: string; remove: string; quantity: string; checkOut: string; sums: SumsWords };

export const contract = CARD_CONTRACT;
export default defineCard("cart", Card, {
  en: { title: "Your cart", empty: "Your cart is empty.", less: "One less", more: "One more", remove: "Take out", quantity: "How many", checkOut: "Check out", sums: SUMS_WORDS.en },
  he: { title: "הסל שלך", empty: "הסל ריק.", less: "אחד פחות", more: "אחד נוסף", remove: "הסרה", quantity: "כמות", checkOut: "לתשלום", sums: SUMS_WORDS.he },
  es: { title: "Tu carrito", empty: "Tu carrito está vacío.", less: "Uno menos", more: "Uno más", remove: "Quitar", quantity: "Cantidad", checkOut: "Finalizar compra", sums: SUMS_WORDS.es },
}, `
.narrow { max-width: 400px; margin-inline: auto; }
.item { align-items: flex-start; }
.steps { display: flex; align-items: center; gap: 10px; padding-block-start: 6px; }
.count { min-width: 20px; text-align: center; }`);
