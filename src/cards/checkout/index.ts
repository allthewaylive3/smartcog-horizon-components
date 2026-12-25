// src/cards/checkout/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import { SUMS_WORDS } from "../../kit/sumsWords";
import type { SumsWords } from "../../kit/sumsWords";
import Card from "./Card.svelte";

export type CheckoutWords = { order: string; booking: string; quantity: string; place: string; book: string; sums: SumsWords };

export const contract = CARD_CONTRACT;
export default defineCard("checkout", Card, {
  en: { order: "Your order", booking: "Your booking", quantity: "Qty", place: "Place the order", book: "Book it", sums: SUMS_WORDS.en },
  he: { order: "ההזמנה שלך", booking: "ההזמנה שלך", quantity: "כמות", place: "ביצוע ההזמנה", book: "אישור ההזמנה", sums: SUMS_WORDS.he },
  es: { order: "Tu pedido", booking: "Tu reserva", quantity: "Cant.", place: "Hacer el pedido", book: "Reservar", sums: SUMS_WORDS.es },
}, ".narrow { max-width: 380px; margin-inline: auto; }");
