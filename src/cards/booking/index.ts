// src/cards/booking/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import { SUMS_WORDS } from "../../kit/sumsWords";
import type { SumsWords } from "../../kit/sumsWords";
import Card from "./Card.svelte";

export type BookingWords = { title: string; empty: string; night: string; remove: string; checkIn: string; checkOut: string; next: string; needsDates: string; sums: SumsWords };

export const contract = CARD_CONTRACT;
export default defineCard("booking", Card, {
  en: { title: "Your stay", empty: "No room is chosen yet.", night: "a night", remove: "Take out", checkIn: "Check-in", checkOut: "Check-out", next: "Check the booking", needsDates: "Choose the dates", sums: SUMS_WORDS.en },
  he: { title: "השהייה שלך", empty: "עדיין לא נבחר חדר.", night: "ללילה", remove: "הסרה", checkIn: "הגעה", checkOut: "עזיבה", next: "לסיכום ההזמנה", needsDates: "יש לבחור תאריכים", sums: SUMS_WORDS.he },
  es: { title: "Tu estancia", empty: "Aún no hay habitación elegida.", night: "por noche", remove: "Quitar", checkIn: "Llegada", checkOut: "Salida", next: "Revisar la reserva", needsDates: "Elige las fechas", sums: SUMS_WORDS.es },
}, `
.narrow { max-width: 420px; margin-inline: auto; }
.item { flex-direction: column; align-items: stretch; }
.grow { flex: 1; min-width: 0; }
.dates { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.dates .input { padding: 0 10px; font-size: 16px; min-width: 0; }
@container (max-width: 330px) { .dates { grid-template-columns: 1fr; } }`);
