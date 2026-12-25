// src/cards/time-slots/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type TimeSlotsWords = { minutes: string; now: string; none: string; days: string; zone: string };

export const contract = CARD_CONTRACT;
export default defineCard("time-slots", Card, {
  en: { minutes: "{count} minutes", now: "Booked now for", none: "Nothing is free in these days. Ask for others.", days: "Days", zone: "Times are in" },
  he: { minutes: "{count} דקות", now: "נקבעה כרגע ל", none: "אין שעות פנויות בימים האלה. אפשר לבקש ימים אחרים.", days: "ימים", zone: "השעות לפי" },
  es: { minutes: "{count} minutos", now: "Reservada para el", none: "No hay horas libres esos días. Pide otros.", days: "Días", zone: "Horas en" },
}, `
.narrow { max-width: 420px; margin-inline: auto; }
.days { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin-inline: -16px; padding: 4px 16px; }
.days::-webkit-scrollbar { display: none; }
.day { flex: 0 0 60px; display: grid; justify-items: center; gap: 2px; padding: 10px 0; border: 1px solid var(--rule-strong); border-radius: 14px; background: none; cursor: pointer; }
.day small { font-size: 12px; color: var(--faint); }
.day b { font-size: 18px; font-weight: 500; }
.day[aria-selected="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
.day[aria-selected="true"] small { color: inherit; opacity: 0.75; }
.day:focus-visible { outline: none; box-shadow: var(--focus); }
.times { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; max-height: 214px; overflow-y: auto; padding: 4px; margin: -4px; }
.times .chip { justify-content: center; min-height: 42px; font-size: 14px; }`);
