// src/cards/room/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type RoomWords = { night: string; choose: string; taken: string; none: string };

export const contract = CARD_CONTRACT;
export default defineCard("room", Card, {
  en: { night: "a night", choose: "Choose this room", taken: "Not available", none: "There are no rooms to show." },
  he: { night: "ללילה", choose: "בחירת החדר", taken: "לא פנוי", none: "אין חדרים להצגה." },
  es: { night: "por noche", choose: "Elegir esta habitación", taken: "No disponible", none: "No hay habitaciones para mostrar." },
}, `
.row > .panel > .body { height: 100%; }
.photo { aspect-ratio: 16 / 10; }
.facts > div { font-size: 13px; }
.facts dd { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.foot { margin-block-start: auto; gap: 12px; }`);
