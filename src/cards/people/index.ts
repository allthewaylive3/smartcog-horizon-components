// src/cards/people/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type PeopleWords = { none: string };

export const contract = CARD_CONTRACT;
export default defineCard("people", Card, { en: { none: "There is nobody to show." }, he: { none: "אין את מי להציג." }, es: { none: "No hay nadie que mostrar." } }, `
.narrow { max-width: 400px; margin-inline: auto; }
.row > * { flex-basis: min(220px, 70cqi); }
.face { flex: 0 0 76px; }
.centered { align-items: center; text-align: center; }
.portrait { width: 72%; }
a.chip { color: var(--ink); text-decoration: none; text-transform: capitalize; min-height: 32px; }`);
